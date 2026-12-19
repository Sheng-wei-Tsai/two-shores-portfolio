import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest
from private_preview import scan
sys.path.insert(0,str(Path('scripts').resolve()))
from discover import select, OWNER


def public(**extra):
    return dict(dict(name='Sample-App',owner={'login': OWNER},visibility='public',
                     private=False,archived=False,fork=False,disabled=False,size=12,
                     created_at='2026-12-20T09:00:00Z',language='Go',description='Demo'),**extra)


class Catalog(unittest.TestCase):
    def test_filter(self):
        for flags in [dict(visibility='private'),dict(private=True),dict(archived=True),dict(fork=True),
                      dict(name='.github'),dict(topics=['portfolio-hide']),dict(size=0),
                      dict(owner={'login':'someone'}),dict(created_at='2024-10-10T00:00:00Z')]:
            self.assertEqual(select([public(**flags)],[]),[])
        self.assertEqual(select([public()], [dict(id='sample-app')]),[])
        self.assertEqual(len(select([public(),public()],[])),1)
        self.assertEqual(select([public(description='someone@example.org')],[])[0]['description'],'')

    def test_bilingual_and_removal(self):
        with TemporaryDirectory() as tmp:
            root=Path(tmp)
            shutil.copytree('src',root/'src',ignore=shutil.ignore_patterns('blender','__pycache__'))
            shutil.copytree('assets/work/concepts',root/'assets/work/concepts')
            shutil.copytree('_intake',root/'_intake',ignore=shutil.ignore_patterns('__pycache__'))
            for rows in [[public(description='<script>BAD</script>')],[]]:
                (root/'src/recent.json').write_text(json.dumps(select(rows,[])))
                subprocess.run([sys.executable,'src/build-index.py'],cwd=root,check=True,
                               env={**os.environ,'SITE_OUTPUT':tmp,'INTAKE_ORIGIN':''})
                for path in ['index.html','zh/index.html']:
                    html=(root/path).read_text()
                    self.assertNotIn('<script>BAD',html)
                    self.assertEqual(html.count('https://github.com/'+OWNER+'/Sample-App'),len(rows))

    def test_private_artwork(self):
        with TemporaryDirectory() as tmp:
            folder=Path(tmp)
            item=dict(visibility='PRIVATE',owner={'login':OWNER},id='secret-id',name='client-xyz-booking',
                      description='someone@example.org',isArchived=False,isFork=False,isEmpty=False)
            for _ in range(2):
                self.assertEqual(scan([item],folder),1)
            files=list(folder.glob('*.svg'))
            self.assertEqual(len(files),1)
            svg=files[0].read_text()
            self.assertIn('Booking',svg)
            for raw in ['client-xyz','someone@','secret-id','github.com','href=','<script']:
                self.assertNotIn(raw,svg)

    def test_anonymous_boundary(self):
        import private_preview
        sys.path.insert(0,str(Path('src').resolve()))
        import anonymous
        from unittest.mock import patch
        import base64
        self.assertEqual([f[1:3] for f in private_preview.FLOWS[:-1]],
                         [f[:2] for f in anonymous.FLOWS])
        item=dict(visibility='PRIVATE',owner={'login':OWNER},id='secret-id',name='client-xyz-booking',
                  description='someone@example.org',isArchived=False,isFork=False,isEmpty=False)
        codes=private_preview.categories([item,item,dict(item,name='unmatched'),dict(item,name='ai',isFork=True)])
        self.assertEqual(codes,[0])
        with patch('subprocess.check_output',return_value=base64.b64encode(b'[]')),patch('subprocess.run') as run:
            private_preview.publish(codes)
            self.assertEqual(run.call_args.args[0][-1],'categories=[0]')
        for value in [['secret'],[0,0],[0,16],[-1],[1,0],[False],{'client':1}]:
            with self.assertRaises(ValueError):
                anonymous.validate(value)
        with patch.object(Path,'read_text',return_value=json.dumps(list(range(10)))):
            for lang in ['zh','en']:
                html=anonymous.render(lang)
                self.assertEqual(html.count('<svg'),10)
                for raw in ['href=', 'src=', 'github.com', 'client-xyz', 'secret-id','someone@','<script']:
                    self.assertNotIn(raw,html)


    def test_curated_art_only_while_eligible(self):
        import private_preview, anonymous
        import xml.etree.ElementTree as ET
        item=dict(visibility='PRIVATE',owner={'login':OWNER},id='secret-id',name='unclassified',
                  isArchived=False,isFork=False,isEmpty=False)
        mapping={'secret-id':10}
        self.assertEqual(private_preview.categories([item],mapping),[10])
        self.assertEqual(private_preview.categories([dict(item,isArchived=True)],mapping),[])
        self.assertEqual(private_preview.categories([],mapping),[])
        with self.assertRaises(ValueError):
            private_preview.categories([item],{'secret-id':'sensitive'})
        for key,*_ in anonymous.CONCEPTS:
            svg=(Path('assets/work/concepts')/(key+'.svg')).read_text()
            for el in ET.fromstring(svg).iter():
                self.assertIn(el.tag.split('}')[-1], ['svg','rect','text','line','circle','polyline','path','g'])
                self.assertFalse(any(k.lower().startswith('on') for k in el.attrib))
            for raw in ['@','href','url(', 'github.com','secret-id']:
                self.assertNotIn(raw,svg)
