var Sf=[{id:"gradland",title:"Gradland",repository:"https://github.com/Sheng-wei-Tsai/gradland",question:"How can graduates get useful feedback on an Australian tech r\xE9sum\xE9?",evidence:"https://github.com/Sheng-wei-Tsai/gradland-showcase",domain:"AI engineering",summary:"Help international IT graduates turn a r\xE9sum\xE9 into specific next steps. A repeatable evaluation caught incomplete model responses and made quality and cost comparable.",stack:"Next.js \xB7 PostgreSQL \xB7 LLM evaluations",live:"https://gradland.au/",x:-.25,stop:"Ice shop",featured:1,image:"gradland.jpg",links:{live:"https://gradland.au/",source:"https://github.com/Sheng-wei-Tsai/gradland",evidence:"https://github.com/Sheng-wei-Tsai/gradland-showcase"},case_stack:"Next.js 16 \xB7 React 19 \xB7 TypeScript \xB7 Supabase Postgres \xB7 Stripe \xB7 Claude and OpenAI models",case:{en:{kicker:"AI engineering \xB7 solo product since March 2026",outcome:"Career tools for international IT graduates in Australia, with an AI r\xE9sum\xE9 analyser scored against labelled cases on every prompt change.",problem:"International IT graduates in Australia need r\xE9sum\xE9 feedback, interview practice, visa tracking and job search, in English and Traditional Chinese. Every AI call costs money, can be attacked through its input and can return malformed output.",built:["An AI r\xE9sum\xE9 analyser, interview mentor, visa tracker, live Australian job search and market insights, in English and Traditional Chinese.","One guarded path for every model call: a same-origin check, session and plan checks, a daily cap per endpoint kept in Postgres, user text wrapped as data, and output validated before it reaches the browser.","Subscriptions driven only by signed, idempotent Stripe webhooks.","21 GitHub Actions workflows, including a daily job scraper and a weekly dependency fix that opens its own tested pull request. 80 Vitest test files gate every deploy."],decisions:["Score the r\xE9sum\xE9 analyser against 12 labelled cases on every pull request that touches its prompt. The first run caught a token-limit bug failing 34 of 36 runs; the fix took the pass rate from 6% to 83% at 95% lower cost.","Route each task to the cheapest model that does it well, and cap each AI endpoint per day.","Treat every model call as untrusted input and untrusted output."]},zh:{kicker:"AI \u5DE5\u7A0B \xB7 2026 \u5E74 3 \u6708\u8D77\u7368\u7ACB\u958B\u767C",outcome:"\u7D66\u5728\u6FB3\u6D32\u7684\u570B\u969B IT \u7562\u696D\u751F\u7684\u6C42\u8077\u5DE5\u5177\uFF1BAI \u5C65\u6B77\u5206\u6790\u6BCF\u6B21\u6539\u63D0\u793A\u8A5E\u90FD\u6703\u8DD1\u4E00\u7D44\u6A19\u8A3B\u597D\u7684\u6E2C\u8A66\u6848\u4F8B\u8A55\u5206\u3002",problem:"\u5728\u6FB3\u6D32\u7684\u570B\u969B IT \u7562\u696D\u751F\u9700\u8981\u5C65\u6B77\u5EFA\u8B70\u3001\u9762\u8A66\u7DF4\u7FD2\u3001\u7C3D\u8B49\u8FFD\u8E64\u548C\u627E\u5DE5\u4F5C\uFF0C\u800C\u4E14\u8981\u6709\u82F1\u6587\u548C\u7E41\u9AD4\u4E2D\u6587\u3002\u6BCF\u4E00\u6B21 AI \u547C\u53EB\u90FD\u8981\u82B1\u9322\uFF0C\u8F38\u5165\u53EF\u80FD\u88AB\u653B\u64CA\uFF0C\u8F38\u51FA\u4E5F\u53EF\u80FD\u683C\u5F0F\u932F\u8AA4\u3002",built:["AI \u5C65\u6B77\u5206\u6790\u3001\u9762\u8A66\u5C0E\u5E2B\u3001\u7C3D\u8B49\u8FFD\u8E64\u3001\u5373\u6642\u6FB3\u6D32\u8077\u7F3A\u641C\u5C0B\u548C\u5E02\u5834\u5206\u6790\uFF0C\u63D0\u4F9B\u82F1\u6587\u8207\u7E41\u9AD4\u4E2D\u6587\u3002","\u6240\u6709\u6A21\u578B\u547C\u53EB\u90FD\u8D70\u540C\u4E00\u689D\u9632\u8B77\u8DEF\u7DDA\uFF1A\u540C\u6E90\u6AA2\u67E5\u3001\u767B\u5165\u8207\u65B9\u6848\u6AA2\u67E5\u3001\u6BCF\u500B\u7AEF\u9EDE\u5728 Postgres \u88E1\u7684\u6BCF\u65E5\u4E0A\u9650\u3001\u4F7F\u7528\u8005\u6587\u5B57\u7576\u6210\u8CC7\u6599\u5305\u8D77\u4F86\uFF0C\u8F38\u51FA\u9A57\u8B49\u904E\u624D\u9001\u5230\u700F\u89BD\u5668\u3002","\u8A02\u95B1\u72C0\u614B\u53EA\u7531\u7C3D\u7AE0\u9A57\u8B49\u3001\u53EF\u91CD\u653E\u7684 Stripe webhook \u6C7A\u5B9A\u3002","21 \u500B GitHub Actions \u5DE5\u4F5C\u6D41\u7A0B\uFF0C\u5305\u62EC\u6BCF\u65E5\u8077\u7F3A\u722C\u87F2\uFF0C\u4EE5\u53CA\u6BCF\u9031\u81EA\u52D5\u4FEE\u76F8\u4F9D\u5957\u4EF6\u3001\u81EA\u5DF1\u958B\u6E2C\u8A66\u904E\u7684 PR\u3002\u6BCF\u6B21\u90E8\u7F72\u524D\u8981\u904E 80 \u500B Vitest \u6E2C\u8A66\u6A94\u3002"],decisions:["\u6BCF\u500B\u52D5\u5230\u63D0\u793A\u8A5E\u7684 PR \u90FD\u7528 12 \u500B\u6A19\u8A3B\u6848\u4F8B\u8A55\u5206\u5C65\u6B77\u5206\u6790\u3002\u7B2C\u4E00\u6B21\u8DD1\u5C31\u6293\u5230\u4E00\u500B token \u4E0A\u9650\u7684 bug\uFF0C36 \u6B21\u88E1\u5931\u6557 34 \u6B21\uFF1B\u4FEE\u597D\u5F8C\u901A\u904E\u7387\u5F9E 6% \u5347\u5230 83%\uFF0C\u6210\u672C\u5C11 95%\u3002","\u6BCF\u500B\u4EFB\u52D9\u4EA4\u7D66\u505A\u5F97\u597D\u7684\u6700\u4FBF\u5B9C\u6A21\u578B\uFF0C\u6BCF\u500B AI \u7AEF\u9EDE\u6BCF\u5929\u6709\u4E0A\u9650\u3002","\u628A\u6BCF\u6B21\u6A21\u578B\u547C\u53EB\u7684\u8F38\u5165\u548C\u8F38\u51FA\u90FD\u7576\u6210\u4E0D\u53EF\u4FE1\u4EFB\u3002"]}}},{id:"ann-hostel-ayutthaya",title:"UNIT 2 Hostel",repository:"https://github.com/Sheng-wei-Tsai/ann-hostel-ayutthaya",question:"What happens when two guests request the last bed for the same night?",evidence:"https://github.com/Sheng-wei-Tsai/ann-hostel-ayutthaya/blob/3c8e2b8aa786861f42b8310940692afa32fe4b02/tests/integration/createPendingReservation.test.ts",domain:"Booking systems",summary:"Reserve a hostel bed across several nights. A database constraint and a concurrent booking test protect the last available bed when two guests request it together.",stack:"Next.js \xB7 PostgreSQL \xB7 Integration tests",live:"https://annhostelinayutthaya.vercel.app/en",x:22,stop:"Queenslander",featured:2,image:"ann-hostel-ayutthaya.jpg",links:{live:"https://annhostelinayutthaya.vercel.app/en",source:"https://github.com/Sheng-wei-Tsai/ann-hostel-ayutthaya",evidence:"https://github.com/Sheng-wei-Tsai/ann-hostel-ayutthaya/blob/3c8e2b8aa786861f42b8310940692afa32fe4b02/tests/integration/createPendingReservation.test.ts"},case_stack:"Next.js \xB7 TypeScript \xB7 Postgres \xB7 Drizzle \xB7 next-intl \xB7 Vitest \xB7 Playwright",case:{en:{kicker:"Booking systems \xB7 a co-working hostel in Ayutthaya",outcome:"Guests book a dorm bed across several nights; a database constraint and a race test make sure the last bed goes to exactly one of them.",problem:"A small co-working hostel in Ayutthaya, Thailand, takes dorm bookings online in English, Thai and Chinese. Two guests must never get the same bed for the same night, even when they press Book at the same moment.",built:["Multi-night bookings stored as one row per bed per night, with a pending state, owner approval or rejection, confirmation and cancellation, each with integration tests.","Rules checked at booking time: valid dates, a real bed, an occupied bed refused, and male and female dorms kept separate.","English, Thai and Chinese text from message files, with a translation check in the verify script, and booking emails.","Vitest unit and integration tests, Playwright end-to-end tests and a Lighthouse CI budget."],decisions:["Protect the last bed in the database: a unique bed-and-night constraint means exactly one insert wins, and a test races two bookings with Promise.all to prove it.","A written design system (DESIGN.md) as the source of truth: colour tokens only, and a contrast table that bans the two accent colours as text.","Quiet Ayutthaya heritage instead of tourist clich\xE9s: celadon and temple gold as small accents on a calm cream base."]},zh:{kicker:"\u8A02\u623F\u7CFB\u7D71 \xB7 \u5927\u57CE\u5E9C\u7684\u5171\u4EAB\u5DE5\u4F5C\u7A7A\u9593\u9752\u65C5",outcome:"\u623F\u5BA2\u53EF\u4EE5\u9023\u7E8C\u8A02\u597D\u5E7E\u665A\u7684\u5E8A\u4F4D\uFF1B\u8CC7\u6599\u5EAB\u7D04\u675F\u52A0\u4E0A\u540C\u6642\u6436\u8A02\u7684\u6E2C\u8A66\uFF0C\u4FDD\u8B49\u6700\u5F8C\u4E00\u5F35\u5E8A\u53EA\u6703\u7D66\u5176\u4E2D\u4E00\u500B\u4EBA\u3002",problem:"\u6CF0\u570B\u5927\u57CE\u5E9C\u4E00\u9593\u5C0F\u578B\u5171\u4EAB\u5DE5\u4F5C\u7A7A\u9593\u9752\u65C5\uFF0C\u7528\u82F1\u6587\u3001\u6CF0\u6587\u548C\u4E2D\u6587\u5728\u7DB2\u8DEF\u4E0A\u63A5\u53D7\u5E8A\u4F4D\u9810\u8A02\u3002\u5169\u500B\u4EBA\u7D55\u5C0D\u4E0D\u80FD\u8A02\u5230\u540C\u4E00\u665A\u7684\u540C\u4E00\u5F35\u5E8A\uFF0C\u5C31\u7B97\u4ED6\u5011\u540C\u6642\u6309\u4E0B\u9810\u8A02\u4E5F\u4E00\u6A23\u3002",built:["\u591A\u665A\u9810\u8A02\u5B58\u6210\u6BCF\u5F35\u5E8A\u6BCF\u4E00\u665A\u4E00\u5217\uFF0C\u6709\u5F85\u78BA\u8A8D\u3001\u5E97\u4E3B\u6838\u51C6\u6216\u62D2\u7D55\u3001\u78BA\u8A8D\u548C\u53D6\u6D88\uFF0C\u6BCF\u4E00\u6B65\u90FD\u6709\u6574\u5408\u6E2C\u8A66\u3002","\u8A02\u623F\u6642\u6AA2\u67E5\u898F\u5247\uFF1A\u65E5\u671F\u5408\u7406\u3001\u5E8A\u4F4D\u5B58\u5728\u3001\u5DF2\u88AB\u8A02\u8D70\u7684\u5E8A\u6703\u88AB\u62D2\u7D55\u3001\u7537\u5973\u5BBF\u820D\u5206\u958B\u3002","\u82F1\u6587\u3001\u6CF0\u6587\u3001\u4E2D\u6587\u6587\u5B57\u4F86\u81EA\u8A0A\u606F\u6A94\uFF0C\u9A57\u8B49\u8173\u672C\u6703\u6AA2\u67E5\u7FFB\u8B6F\uFF1B\u53E6\u6709\u8A02\u623F\u901A\u77E5\u4FE1\u3002","Vitest \u55AE\u5143\u8207\u6574\u5408\u6E2C\u8A66\u3001Playwright \u7AEF\u5C0D\u7AEF\u6E2C\u8A66\uFF0C\u4EE5\u53CA Lighthouse CI \u6548\u80FD\u9580\u6ABB\u3002"],decisions:["\u5728\u8CC7\u6599\u5EAB\u88E1\u4FDD\u8B77\u6700\u5F8C\u4E00\u5F35\u5E8A\uFF1A\u5E8A\u4F4D\u52A0\u65E5\u671F\u7684\u552F\u4E00\u7D04\u675F\u8B93\u53EA\u6709\u4E00\u7B46\u5BEB\u5165\u6210\u529F\uFF0C\u518D\u7528 Promise.all \u540C\u6642\u9001\u51FA\u5169\u7B46\u9810\u8A02\u7684\u6E2C\u8A66\u4F86\u8B49\u660E\u3002","\u5BEB\u6210\u6587\u4EF6\u7684\u8A2D\u8A08\u7CFB\u7D71\uFF08DESIGN.md\uFF09\u662F\u552F\u4E00\u6A19\u6E96\uFF1A\u53EA\u7528\u8272\u5F69\u8B8A\u6578\uFF0C\u5C0D\u6BD4\u8868\u7981\u6B62\u5169\u500B\u9EDE\u7DB4\u8272\u7576\u6587\u5B57\u3002","\u5B89\u975C\u7684\u5927\u57CE\u53E4\u90FD\u98A8\u683C\uFF0C\u4E0D\u7528\u89C0\u5149\u523B\u677F\u5370\u8C61\uFF1A\u9752\u74F7\u7DA0\u548C\u5BFA\u5EDF\u91D1\u53EA\u7576\u5C0F\u9EDE\u7DB4\uFF0C\u5E95\u8272\u662F\u5E73\u975C\u7684\u7C73\u767D\u3002"]}}},{id:"neoquest.nvim",title:"NeoQuest",repository:"https://github.com/Sheng-wei-Tsai/neoquest.nvim",question:"How can learners practise an editing skill inside their own Neovim setup?",evidence:"https://github.com/Sheng-wei-Tsai/neoquest.nvim/blob/4fa8b20a59115714f78bc1e229fef03becd462f2/lua/neoquest/validator.lua",domain:"Developer tools",summary:"Practise editing inside Neovim. Missions check the live buffer and save progress locally, so learners can use their own editor setup.",stack:"Lua \xB7 Neovim \xB7 Event-driven validation",live:null,x:31,stop:"Milk bar",featured:8,image:null,links:{source:"https://github.com/Sheng-wei-Tsai/neoquest.nvim",evidence:"https://github.com/Sheng-wei-Tsai/neoquest.nvim/blob/4fa8b20a59115714f78bc1e229fef03becd462f2/lua/neoquest/validator.lua"},case_stack:"Lua \xB7 Neovim \xB7 plenary.nvim tests",snippet:"terminal",case:{en:{kicker:"Developer tools \xB7 Neovim plugin",outcome:"Learn Neovim through 12 chapters of missions that check real edits in your own editor, with your own plugins.",problem:"Vim tutorials run in a sandbox, so the skills don't carry over to your own config and plugins.",built:["12 chapters, from survival mode to LSP and Git workflows, with missions that adapt to the plugins you have installed.","Validation on the live buffer: custom checks or line diffs against a goal, run as you edit.","Keystroke scoring with eight anti-pattern detectors, run once when the mission ends.","An optional AI coach on local Ollama or any OpenAI-compatible endpoint, called in the background."],decisions:["Real buffers, not a sandbox: missions run in your own Neovim.","Keep keystroke tracking cheap: the key callback only appends to an array, under 1 ms.","Local-first progress in a versioned JSON file, with no account and no telemetry. 151 specs run on Neovim 0.9.5 and stable."]},zh:{kicker:"\u958B\u767C\u8005\u5DE5\u5177 \xB7 Neovim \u5916\u639B",outcome:"\u7528 12 \u7AE0\u4EFB\u52D9\u5B78 Neovim\uFF0C\u5728\u4F60\u81EA\u5DF1\u7684\u7DE8\u8F2F\u5668\u548C\u5916\u639B\u88E1\u6AA2\u67E5\u771F\u6B63\u7684\u7DE8\u8F2F\u3002",problem:"Vim \u6559\u5B78\u90FD\u5728\u6C99\u76D2\u88E1\u8DD1\uFF0C\u5B78\u5230\u7684\u6280\u5DE7\u642C\u4E0D\u56DE\u4F60\u81EA\u5DF1\u7684\u8A2D\u5B9A\u548C\u5916\u639B\u3002",built:["12 \u7AE0\uFF0C\u5F9E\u6C42\u751F\u6A21\u5F0F\u5230 LSP \u548C Git \u5DE5\u4F5C\u6D41\u7A0B\uFF0C\u4EFB\u52D9\u6703\u4F9D\u4F60\u88DD\u7684\u5916\u639B\u8ABF\u6574\u3002","\u76F4\u63A5\u6AA2\u67E5\u6B63\u5728\u7DE8\u8F2F\u7684\u7DE9\u885D\u5340\uFF1A\u81EA\u8A02\u6AA2\u67E5\u6216\u8207\u76EE\u6A19\u9010\u884C\u6BD4\u5C0D\uFF0C\u908A\u7DE8\u8F2F\u908A\u9A57\u8B49\u3002","\u6309\u9375\u8A55\u5206\u52A0\u4E0A\u516B\u7A2E\u58DE\u7FD2\u6163\u5075\u6E2C\uFF0C\u4EFB\u52D9\u7D50\u675F\u6642\u624D\u8A08\u7B97\u4E00\u6B21\u3002","\u53EF\u9078\u7684 AI \u6559\u7DF4\uFF0C\u4F7F\u7528\u672C\u5730 Ollama \u6216\u4EFB\u4F55\u76F8\u5BB9 OpenAI \u7684\u7AEF\u9EDE\uFF0C\u5728\u80CC\u666F\u547C\u53EB\u3002"],decisions:["\u771F\u6B63\u7684\u7DE9\u885D\u5340\uFF0C\u4E0D\u662F\u6C99\u76D2\uFF1A\u4EFB\u52D9\u5728\u4F60\u81EA\u5DF1\u7684 Neovim \u88E1\u8DD1\u3002","\u6309\u9375\u8FFD\u8E64\u8981\u8F15\uFF1A\u6309\u9375\u56DE\u547C\u53EA\u628A\u6309\u9375\u52A0\u9032\u9663\u5217\uFF0C\u4E0D\u5230 1 \u6BEB\u79D2\u3002","\u9032\u5EA6\u5B58\u5728\u672C\u6A5F\u3001\u6709\u7248\u672C\u865F\u7684 JSON \u6A94\uFF0C\u4E0D\u7528\u5E33\u865F\u3001\u6C92\u6709\u8FFD\u8E64\u3002151 \u500B\u6E2C\u8A66\u5728 Neovim 0.9.5 \u548C stable \u4E0A\u8DD1\u3002"]}}},{id:"rebuild_motor_studio_ecommerce",title:"Haofada Motor Studio",repository:"https://github.com/Sheng-wei-Tsai/rebuild_motor_studio_ecommerce",question:"How does a motorcycle shop track compatible parts and stock after a sale?",evidence:"https://github.com/Sheng-wei-Tsai/rebuild_motor_studio_ecommerce/blob/0fbc282dead63326a8588dbb9c0a6a0ecf2441a1/tests/unit/materials.test.ts",domain:"Retail operations",summary:"Explore a Taipei motorcycle shop\u2019s services, used bikes and booking enquiries. Behind the counter, the inventory workflow connects parts, compatible bikes and stock movements.",stack:"TypeScript \xB7 Next.js \xB7 Supabase",live:"https://motor-studio-ecommerce.vercel.app/",x:5.05,stop:"Motor studio",featured:3,image:"rebuild_motor_studio_ecommerce.jpg",links:{live:"https://motor-studio-ecommerce.vercel.app/",source:"https://github.com/Sheng-wei-Tsai/rebuild_motor_studio_ecommerce",evidence:"https://github.com/Sheng-wei-Tsai/rebuild_motor_studio_ecommerce/blob/0fbc282dead63326a8588dbb9c0a6a0ecf2441a1/tests/unit/materials.test.ts"},case_stack:"Next.js \xB7 TypeScript \xB7 Supabase \xB7 Playwright \xB7 Vercel",case:{en:{kicker:"Retail operations \xB7 a motorcycle shop in Taipei",outcome:"A mobile-first site for a Taipei motorcycle shop, rebuilt as a tested Next.js app with bookings and a parts inventory workflow.",problem:"A neighbourhood motorcycle service shop in Taipei needed a site that shows its services, used bikes and hours on a phone, takes booking enquiries, and keeps track of parts and stock behind the counter.",built:["Seven pages: home, services (nine services with prices and durations), parts shop, used bikes with filters and a detail page, a four-step booking flow, about and contact.","A move from the design prototype into a production Next.js and TypeScript app.","An inventory workflow that links parts, compatible bikes and stock movements.","A chat widget with six quick replies and answers in Chinese and English."],decisions:["Lock the design tokens (paper, ink, brand red, brass) before building pages, so the prototype and the app look the same.","Every push to the main branch deploys on Vercel and applies new Supabase migrations through a GitHub workflow; pull requests get preview deploys.","Typecheck, lint, unit tests, Playwright end-to-end tests and a build as the quality gate."]},zh:{kicker:"\u96F6\u552E\u71DF\u904B \xB7 \u53F0\u5317\u7684\u6A5F\u8ECA\u884C",outcome:"\u70BA\u53F0\u5317\u4E00\u9593\u6A5F\u8ECA\u884C\u505A\u7684\u624B\u6A5F\u512A\u5148\u7DB2\u7AD9\uFF0C\u91CD\u5BEB\u6210\u6709\u6E2C\u8A66\u7684 Next.js \u61C9\u7528\uFF0C\u5305\u542B\u9810\u7D04\u548C\u96F6\u4EF6\u5EAB\u5B58\u6D41\u7A0B\u3002",problem:"\u53F0\u5317\u4E00\u9593\u793E\u5340\u6A5F\u8ECA\u884C\u9700\u8981\u4E00\u500B\u7DB2\u7AD9\uFF1A\u5728\u624B\u6A5F\u4E0A\u5C31\u770B\u5F97\u5230\u670D\u52D9\u3001\u4E8C\u624B\u8ECA\u548C\u71DF\u696D\u6642\u9593\uFF0C\u80FD\u63A5\u53D7\u9810\u7D04\uFF0C\u6AC3\u6AAF\u5F8C\u9762\u9084\u8981\u7BA1\u96F6\u4EF6\u548C\u5EAB\u5B58\u3002",built:["\u4E03\u500B\u9801\u9762\uFF1A\u9996\u9801\u3001\u670D\u52D9\uFF08\u4E5D\u9805\u670D\u52D9\u9644\u50F9\u683C\u8207\u6642\u9593\uFF09\u3001\u96F6\u4EF6\u5546\u5E97\u3001\u53EF\u7BE9\u9078\u7684\u4E8C\u624B\u8ECA\u548C\u8A73\u7D30\u9801\u3001\u56DB\u6B65\u9A5F\u9810\u7D04\u3001\u95DC\u65BC\u6211\u5011\u3001\u806F\u7D61\u8CC7\u8A0A\u3002","\u5F9E\u8A2D\u8A08\u539F\u578B\u642C\u5230\u6B63\u5F0F\u7684 Next.js + TypeScript \u61C9\u7528\u3002","\u628A\u96F6\u4EF6\u3001\u9069\u7528\u8ECA\u6B3E\u548C\u5EAB\u5B58\u7570\u52D5\u4E32\u5728\u4E00\u8D77\u7684\u5EAB\u5B58\u6D41\u7A0B\u3002","\u6709\u516D\u500B\u5FEB\u901F\u56DE\u8986\u3001\u4E2D\u82F1\u6587\u56DE\u7B54\u7684\u804A\u5929\u5C0F\u5DE5\u5177\u3002"],decisions:["\u5148\u9396\u5B9A\u8A2D\u8A08\u8B8A\u6578\uFF08\u7D19\u8272\u3001\u58A8\u8272\u3001\u54C1\u724C\u7D05\u3001\u9EC3\u9285\uFF09\uFF0C\u518D\u505A\u9801\u9762\uFF0C\u8B93\u539F\u578B\u548C\u6B63\u5F0F\u7248\u9577\u5F97\u4E00\u6A23\u3002","\u6BCF\u6B21\u63A8\u5230\u4E3B\u5206\u652F\u5C31\u5728 Vercel \u90E8\u7F72\uFF0C\u4E26\u900F\u904E GitHub \u5DE5\u4F5C\u6D41\u7A0B\u5957\u7528\u65B0\u7684 Supabase \u8CC7\u6599\u5EAB\u9077\u79FB\uFF1BPR \u6709\u9810\u89BD\u90E8\u7F72\u3002","\u578B\u5225\u6AA2\u67E5\u3001lint\u3001\u55AE\u5143\u6E2C\u8A66\u3001Playwright \u7AEF\u5C0D\u7AEF\u6E2C\u8A66\u548C\u5EFA\u7F6E\uFF0C\u5168\u90E8\u901A\u904E\u624D\u7B97\u904E\u95DC\u3002"]}}},{id:"bank-rate-radar",title:"Bank Rate Radar",repository:"https://github.com/Sheng-wei-Tsai/bank-rate-radar",featured:4,image:"bank-rate-radar.jpg",links:{live:"https://pcvaw5j25zdp2wkfwloe6i66tq0xdivl.lambda-url.ap-southeast-2.on.aws/",source:"https://github.com/Sheng-wei-Tsai/bank-rate-radar"},case_stack:"Python \xB7 FastAPI \xB7 SQLite and Postgres \xB7 AWS Lambda \xB7 S3 \xB7 CloudFormation",case:{en:{kicker:"Data engineering \xB7 AWS for about $0 a month",outcome:"Every Australian bank's home-loan and savings rates from the Consumer Data Right APIs, refreshed daily, with every rate change kept.",problem:"Every Australian bank publishes its products and rates through public Consumer Data Right (CDR) APIs. They are free but hard to use across banks: each supports different API versions, names the same things differently and mixes rates that look comparable but aren't.",built:["A daily ingest of all 115 banks in the CDR Register (about 22,700 rates) with version negotiation, paging, retries and per-bank isolation.","A normaliser that classifies LVR and balance tiers, ranks deposit and lending rates separately and skips impossible rates, each case tested on saved real bank responses.","A FastAPI service for the cheapest rates by loan type and LVR, this week's rate changes in basis points and each rate's history, plus a framework-free web page.","45 tests, run in CI on both SQLite and Postgres."],decisions:["Store changes, not snapshots: a history row is written only when a rate moves.","One SQLite file in S3 instead of a database server, because there is one writer a day. No RDS, NAT gateway or load balancer; the API is a free Lambda function URL.","A partial read never withdraws rates, and one bank failing never stops the others."]},zh:{kicker:"\u8CC7\u6599\u5DE5\u7A0B \xB7 \u6BCF\u6708\u7D04 0 \u7F8E\u5143\u7684 AWS",outcome:"\u5F9E\u6D88\u8CBB\u8005\u8CC7\u6599\u6B0A\uFF08CDR\uFF09API \u6293\u4E0B\u5168\u6FB3\u6D32\u9280\u884C\u7684\u623F\u8CB8\u548C\u5B58\u6B3E\u5229\u7387\uFF0C\u6BCF\u5929\u66F4\u65B0\uFF0C\u6BCF\u4E00\u6B21\u5229\u7387\u8B8A\u52D5\u90FD\u4FDD\u7559\u3002",problem:"\u6FB3\u6D32\u6BCF\u5BB6\u9280\u884C\u90FD\u8981\u900F\u904E\u516C\u958B\u7684\u6D88\u8CBB\u8005\u8CC7\u6599\u6B0A\uFF08CDR\uFF09API \u516C\u5E03\u7522\u54C1\u548C\u5229\u7387\u3002\u9019\u4E9B API \u514D\u8CBB\uFF0C\u4F46\u8DE8\u9280\u884C\u5F88\u96E3\u7528\uFF1A\u6BCF\u5BB6\u652F\u63F4\u7684 API \u7248\u672C\u4E0D\u540C\uFF0C\u540C\u4E00\u4EF6\u4E8B\u53EB\u6CD5\u4E0D\u540C\uFF0C\u770B\u8D77\u4F86\u80FD\u6BD4\u8F03\u7684\u5229\u7387\u5176\u5BE6\u4E0D\u80FD\u6BD4\u3002",built:["\u6BCF\u5929\u8B80\u53D6 CDR \u540D\u518A\u4E0A\u5168\u90E8 115 \u5BB6\u9280\u884C\uFF08\u7D04 22,700 \u7B46\u5229\u7387\uFF09\uFF0C\u8655\u7406\u7248\u672C\u5354\u5546\u3001\u5206\u9801\u3001\u91CD\u8A66\uFF0C\u800C\u4E14\u6BCF\u5BB6\u9280\u884C\u4E92\u4E0D\u5F71\u97FF\u3002","\u6B63\u898F\u5316\u7A0B\u5F0F\u6703\u5206\u985E\u8CB8\u6B3E\u6210\u6578\u548C\u5B58\u6B3E\u9918\u984D\u7D1A\u8DDD\u3001\u5206\u958B\u6392\u540D\u5B58\u6B3E\u8207\u8CB8\u6B3E\u5229\u7387\u3001\u7565\u904E\u4E0D\u53EF\u80FD\u7684\u5229\u7387\uFF0C\u6BCF\u7A2E\u60C5\u6CC1\u90FD\u7528\u5B58\u4E0B\u4F86\u7684\u771F\u5BE6\u9280\u884C\u56DE\u61C9\u6E2C\u8A66\u3002","FastAPI \u670D\u52D9\uFF1A\u4F9D\u8CB8\u6B3E\u985E\u578B\u548C\u6210\u6578\u627E\u6700\u4F4E\u5229\u7387\u3001\u672C\u9031\u5229\u7387\u8B8A\u52D5\uFF08\u57FA\u9EDE\uFF09\u3001\u55AE\u4E00\u5229\u7387\u7684\u6B77\u53F2\uFF0C\u52A0\u4E0A\u4E0D\u7528\u6846\u67B6\u7684\u7DB2\u9801\u3002","45 \u500B\u6E2C\u8A66\uFF0CCI \u5728 SQLite \u548C Postgres \u4E0A\u5404\u8DD1\u4E00\u6B21\u3002"],decisions:["\u53EA\u5B58\u8B8A\u52D5\uFF0C\u4E0D\u5B58\u5FEB\u7167\uFF1A\u5229\u7387\u6709\u8B8A\u624D\u5BEB\u4E00\u7B46\u6B77\u53F2\u3002","\u7528 S3 \u88E1\u7684\u4E00\u500B SQLite \u6A94\u53D6\u4EE3\u8CC7\u6599\u5EAB\u4F3A\u670D\u5668\uFF0C\u56E0\u70BA\u4E00\u5929\u53EA\u6709\u4E00\u6B21\u5BEB\u5165\u3002\u4E0D\u9700\u8981 RDS\u3001NAT gateway \u6216\u8CA0\u8F09\u5E73\u8861\u5668\uFF1BAPI \u662F\u514D\u8CBB\u7684 Lambda function URL\u3002","\u53EA\u8B80\u5230\u4E00\u90E8\u5206\u6642\u7D55\u4E0D\u4E0B\u67B6\u5229\u7387\uFF1B\u4E00\u5BB6\u9280\u884C\u5931\u6557\u4E0D\u6703\u5F71\u97FF\u5176\u4ED6\u9280\u884C\u3002"]}}},{id:"agentic-frontend-dev-with-codex",title:"agentic-frontend-dev-with-codex",repository:"https://github.com/Sheng-wei-Tsai/agentic-frontend-dev-with-codex"},{id:"AI-powered-application-tracking-system",title:"AI-powered-application-tracking-system",repository:"https://github.com/Sheng-wei-Tsai/AI-powered-application-tracking-system"},{id:"bookbot",title:"bookbot",repository:"https://github.com/Sheng-wei-Tsai/bookbot"},{id:"bookthing_jetbrain",title:"bookthing_jetbrain",repository:"https://github.com/Sheng-wei-Tsai/bookthing_jetbrain"},{id:"build-an-ai-agent-in-python",title:"build-an-ai-agent-in-python",repository:"https://github.com/Sheng-wei-Tsai/build-an-ai-agent-in-python"},{id:"build-static-site-generator",title:"build-static-site-generator",repository:"https://github.com/Sheng-wei-Tsai/build-static-site-generator"},{id:"citr-v9-project",title:"citr-v9-project",repository:"https://github.com/Sheng-wei-Tsai/citr-v9-project"},{id:"devfolio-advisor",title:"Devfolio Advisor",repository:"https://github.com/Sheng-wei-Tsai/devfolio-advisor",featured:7,image:"devfolio-advisor.jpg",links:{live:"https://devfolio-advisor.vercel.app/demo",source:"https://github.com/Sheng-wei-Tsai/devfolio-advisor"},case_stack:"Next.js 16 \xB7 React 19 \xB7 TypeScript \xB7 Claude \xB7 Supabase \xB7 Tailwind",case:{en:{kicker:"AI evaluation \xB7 Next.js",outcome:"Feedback on a GitHub portfolio from three AI advisors, with every review checked against the code it cites.",problem:"AI code reviews can cite files that don't exist. A portfolio reviewer is only useful if each piece of advice is grounded in the repository and survives the next run.",built:["GitHub sign-in that fetches up to 12 prioritised source files per repository within an 18,000-character budget.","Three advisors (frontend, backend and UX) with retries and backoff when the model is overloaded.","A public review workbench at /demo with no sign-in: run six output-contract checks and watch a review with made-up file paths fail.","A checklist that merges new advice without wiping finished tasks, saved in the browser and in Supabase."],decisions:["One shared evaluator for the browser workbench, 13 unit tests and a CI fixture runner that fails on regressions.","Non-streaming model calls with retries, for reliable serverless runs.","Protected routes require an HTTP-only token cookie; npm audit reports 0 vulnerabilities."]},zh:{kicker:"AI \u8A55\u4F30 \xB7 Next.js",outcome:"\u4E09\u4F4D AI \u9867\u554F\u6AA2\u8996\u4F60\u7684 GitHub \u4F5C\u54C1\u96C6\uFF0C\u6BCF\u4E00\u5247\u5EFA\u8B70\u90FD\u6703\u5C0D\u7167\u5B83\u5F15\u7528\u7684\u7A0B\u5F0F\u78BC\u6AA2\u67E5\u3002",problem:"AI \u7A0B\u5F0F\u78BC\u5BE9\u67E5\u53EF\u80FD\u5F15\u7528\u6839\u672C\u4E0D\u5B58\u5728\u7684\u6A94\u6848\u3002\u4F5C\u54C1\u96C6\u9867\u554F\u8981\u6709\u7528\uFF0C\u6BCF\u4E00\u689D\u5EFA\u8B70\u90FD\u5F97\u6839\u64DA\u5BE6\u969B\u7684\u7A0B\u5F0F\u5EAB\uFF0C\u800C\u4E14\u4E0B\u6B21\u518D\u8DD1\u9084\u7AD9\u5F97\u4F4F\u3002",built:["GitHub \u767B\u5165\u5F8C\uFF0C\u6BCF\u500B\u7A0B\u5F0F\u5EAB\u6700\u591A\u6293 12 \u500B\u512A\u5148\u6A94\u6848\uFF0C\u7E3D\u9577\u5EA6\u4E0A\u9650 18,000 \u5B57\u5143\u3002","\u524D\u7AEF\u3001\u5F8C\u7AEF\u3001UX \u4E09\u4F4D\u9867\u554F\uFF0C\u6A21\u578B\u904E\u8F09\u6642\u6703\u91CD\u8A66\u4E26\u9000\u907F\u3002","\u516C\u958B\u7684\u5BE9\u67E5\u5DE5\u4F5C\u53F0 /demo\uFF0C\u4E0D\u7528\u767B\u5165\uFF1A\u8DD1\u516D\u9805\u8F38\u51FA\u898F\u683C\u6AA2\u67E5\uFF0C\u770B\u4E00\u4EFD\u634F\u9020\u6A94\u6848\u8DEF\u5F91\u7684\u5BE9\u67E5\u600E\u9EBC\u88AB\u6293\u51FA\u4F86\u3002","\u5F85\u8FA6\u6E05\u55AE\u6703\u5408\u4F75\u65B0\u5EFA\u8B70\uFF0C\u4E0D\u6703\u6E05\u6389\u5DF2\u5B8C\u6210\u7684\u9805\u76EE\uFF0C\u5B58\u5728\u700F\u89BD\u5668\u548C Supabase\u3002"],decisions:["\u700F\u89BD\u5668\u5DE5\u4F5C\u53F0\u300113 \u500B\u55AE\u5143\u6E2C\u8A66\u548C CI \u7BC4\u4F8B\u6AA2\u67E5\u5171\u7528\u540C\u4E00\u500B\u8A55\u4F30\u5668\uFF0C\u9000\u6B65\u5C31\u5931\u6557\u3002","\u6A21\u578B\u547C\u53EB\u4E0D\u7528\u4E32\u6D41\u4E26\u52A0\u4E0A\u91CD\u8A66\uFF0C\u5728 serverless \u4E0A\u66F4\u7A69\u5B9A\u3002","\u53D7\u4FDD\u8B77\u7684\u8DEF\u7531\u9700\u8981 HTTP-only \u6B0A\u6756 cookie\uFF1Bnpm audit \u56DE\u5831 0 \u500B\u6F0F\u6D1E\u3002"]}}},{id:"filmpire_henry",title:"filmpire_henry",repository:"https://github.com/Sheng-wei-Tsai/filmpire_henry"},{id:"frontendmasters_c-_basics",title:"frontendmasters_c-_basics",repository:"https://github.com/Sheng-wei-Tsai/frontendmasters_c-_basics"},{id:"henryClaw",title:"henryClaw",repository:"https://github.com/Sheng-wei-Tsai/henryClaw"},{id:"learn-ai-coding-starter",title:"learn-ai-coding-starter",repository:"https://github.com/Sheng-wei-Tsai/learn-ai-coding-starter"},{id:"learnforge",title:"LearnForge",repository:"https://github.com/Sheng-wei-Tsai/learnforge",featured:5,image:"learnforge.jpg",links:{live:"https://learnforge-alpha.vercel.app/?lang=en",source:"https://github.com/Sheng-wei-Tsai/learnforge"},case_stack:"Rust \xB7 Tauri v2 \xB7 SQLite FTS5 \xB7 TypeScript \xB7 Gemini \xB7 Ollama",case:{en:{kicker:"AI agents \xB7 native macOS app",outcome:"A native macOS learning agent that turns engineering sources into wiki cards with spaced-repetition reviews, behind an anti-slop filter.",problem:"Learning from engineering feeds means wading through clickbait and AI hype, then forgetting what you read. Running local models on a laptop can also overheat it or send data where it should not go.",built:["A Rust workspace of 11 crates with a Tauri v2 desktop and menu-bar app and a CLI.","A two-stage anti-slop filter: a deterministic pre-filter, then an LLM judge that keeps only items scoring 65 out of 100 or more.","Obsidian wiki cards with Mermaid diagrams and real production case studies, reviewed with FSRS on days 1, 3, 7 and 21.","A resource and thermal guard that reads macOS kernel metrics and throttles local models, and a local MCP server with four tools."],decisions:["Hybrid AI routing: a cloud model first, local Ollama only when the machine has room.","One SQLite file with FTS5 search and code-aware tokenising; vector search is the next step.","Import YouTube subscriptions from a Google Takeout file and follow them by RSS, with no API quota."]},zh:{kicker:"AI \u4EE3\u7406 \xB7 \u539F\u751F macOS \u61C9\u7528",outcome:"\u539F\u751F macOS \u5B78\u7FD2\u4EE3\u7406\uFF1A\u628A\u5DE5\u7A0B\u8CC7\u8A0A\u4F86\u6E90\u6574\u7406\u6210\u77E5\u8B58\u5361\u7247\uFF0C\u7528\u9593\u9694\u91CD\u8907\u8907\u7FD2\uFF0C\u524D\u9762\u9084\u6709\u4E00\u9053\u904E\u6FFE\u5783\u573E\u5167\u5BB9\u7684\u95DC\u5361\u3002",problem:"\u5F9E\u5DE5\u7A0B\u8CC7\u8A0A\u4F86\u6E90\u5B78\u7FD2\uFF0C\u5E38\u8981\u5148\u7FFB\u904E\u4E00\u5806\u6A19\u984C\u9EE8\u548C AI \u7092\u4F5C\uFF0C\u8B80\u5B8C\u53C8\u5FD8\u3002\u5728\u7B46\u96FB\u4E0A\u8DD1\u672C\u5730\u6A21\u578B\u4E5F\u53EF\u80FD\u904E\u71B1\uFF0C\u6216\u628A\u8CC7\u6599\u9001\u5230\u4E0D\u8A72\u53BB\u7684\u5730\u65B9\u3002",built:["11 \u500B crate \u7684 Rust \u5DE5\u4F5C\u5340\uFF0C\u5305\u542B Tauri v2 \u684C\u9762\u8207\u9078\u55AE\u5217\u61C9\u7528\u548C CLI\u3002","\u5169\u6BB5\u5F0F\u904E\u6FFE\uFF1A\u5148\u7528\u56FA\u5B9A\u898F\u5247\u521D\u7BE9\uFF0C\u518D\u7531 LLM \u8A55\u5206\uFF0C\u53EA\u7559\u4E0B 65 \u5206\u4EE5\u4E0A\u7684\u5167\u5BB9\u3002","\u9644 Mermaid \u5716\u548C\u771F\u5BE6\u7DDA\u4E0A\u7CFB\u7D71\u6848\u4F8B\u7684 Obsidian \u77E5\u8B58\u5361\u7247\uFF0C\u7528 FSRS \u5728\u7B2C 1\u30013\u30017\u300121 \u5929\u8907\u7FD2\u3002","\u8B80\u53D6 macOS \u6838\u5FC3\u6307\u6A19\u3001\u6703\u81EA\u52D5\u964D\u4F4E\u672C\u5730\u6A21\u578B\u8CA0\u8F09\u7684\u8CC7\u6E90\u8207\u6EAB\u5EA6\u4FDD\u8B77\uFF0C\u4EE5\u53CA\u6709\u56DB\u500B\u5DE5\u5177\u7684\u672C\u5730 MCP \u4F3A\u670D\u5668\u3002"],decisions:["\u6DF7\u5408 AI \u8DEF\u7531\uFF1A\u5148\u7528\u96F2\u7AEF\u6A21\u578B\uFF0C\u96FB\u8166\u6709\u9918\u88D5\u6642\u624D\u7528\u672C\u5730 Ollama\u3002","\u55AE\u4E00 SQLite \u6A94\uFF0C\u7528 FTS5 \u641C\u5C0B\u4E26\u80FD\u5207\u5206\u7A0B\u5F0F\u78BC\u547D\u540D\uFF1B\u4E0B\u4E00\u6B65\u662F\u5411\u91CF\u641C\u5C0B\u3002","\u5F9E Google Takeout \u532F\u5165 YouTube \u8A02\u95B1\uFF0C\u6539\u7528 RSS \u8FFD\u8E64\uFF0C\u4E0D\u5403 API \u914D\u984D\u3002"]}}},{id:"lunchbox",title:"lunchbox",repository:"https://github.com/Sheng-wei-Tsai/lunchbox"},{id:"mobile_movie_app",title:"mobile_movie_app",repository:"https://github.com/Sheng-wei-Tsai/mobile_movie_app"},{id:"my-irv6-project",title:"my-irv6-project",repository:"https://github.com/Sheng-wei-Tsai/my-irv6-project"},{id:"my-zmk-config-sofle",title:"my-zmk-config-sofle",repository:"https://github.com/Sheng-wei-Tsai/my-zmk-config-sofle"},{id:"obsidian-blogs",title:"obsidian-blogs",repository:"https://github.com/Sheng-wei-Tsai/obsidian-blogs"},{id:"ozexplore",title:"OzExplore",repository:"https://github.com/Sheng-wei-Tsai/ozexplore",featured:6,image:null,links:{source:"https://github.com/Sheng-wei-Tsai/ozexplore"},case_stack:"Go \xB7 PostGIS \xB7 Vector tiles \xB7 Docker",snippet:"map",case:{en:{kicker:"Geospatial \xB7 Go API, backend milestone 1",outcome:"A fast map of Australia's mineral deposits and mining tenements from public data, served as vector tiles straight from PostGIS.",problem:"Exploration geologists work with patchy signal. Typical web maps send every polygon to the browser and filter it there, which slows down once thousands of tenements overlap, and many tools cover one state only.",built:["A Go API that serves vector tiles generated in PostGIS (ST_AsMVT), filtered by commodity, state and status.","Search by deposit name: prefix matches first, then typo-tolerant fuzzy matches.","A GeoJSON ingest with one mapping per data source, so every state shares one schema.","Tiles with ETag and Cache-Control headers, 304 responses and an LRU cache; integration tests run the real SQL against PostGIS."],decisions:["Filter in the database on indexed columns, so each filter combination is its own cacheable tile URL.","Store geometry already projected for the map, with GiST and trigram indexes.","Next: a MapLibre front end and offline packs as single PMTiles files."]},zh:{kicker:"\u5730\u7406\u7A7A\u9593 \xB7 Go API\uFF0C\u5F8C\u7AEF\u7B2C\u4E00\u968E\u6BB5",outcome:"\u7528\u516C\u958B\u8CC7\u6599\u505A\u7684\u6FB3\u6D32\u7926\u5E8A\u8207\u63A1\u7926\u6B0A\u5730\u5716\uFF0C\u76F4\u63A5\u5F9E PostGIS \u7522\u751F\u5411\u91CF\u5716\u78DA\uFF0C\u901F\u5EA6\u5F88\u5FEB\u3002",problem:"\u63A2\u52D8\u5730\u8CEA\u5E2B\u5E38\u5728\u6536\u8A0A\u5F88\u5DEE\u7684\u91CE\u5916\u5DE5\u4F5C\u3002\u4E00\u822C\u7DB2\u9801\u5730\u5716\u628A\u6BCF\u500B\u591A\u908A\u5F62\u90FD\u9001\u5230\u700F\u89BD\u5668\u518D\u7BE9\u9078\uFF0C\u4E0A\u5343\u500B\u91CD\u758A\u7684\u7926\u6B0A\u5340\u5C31\u6703\u8B8A\u6162\uFF0C\u800C\u4E14\u5F88\u591A\u5DE5\u5177\u53EA\u6DB5\u84CB\u4E00\u500B\u5DDE\u3002",built:["\u7528 Go \u5BEB\u7684 API\uFF0C\u5F9E PostGIS\uFF08ST_AsMVT\uFF09\u7522\u751F\u5411\u91CF\u5716\u78DA\uFF0C\u53EF\u4F9D\u7926\u7A2E\u3001\u5DDE\u548C\u72C0\u614B\u7BE9\u9078\u3002","\u4F9D\u7926\u5E8A\u540D\u7A31\u641C\u5C0B\uFF1A\u5148\u627E\u524D\u7DB4\u76F8\u7B26\uFF0C\u518D\u627E\u5BB9\u932F\u7684\u6A21\u7CCA\u6BD4\u5C0D\u3002","GeoJSON \u532F\u5165\uFF0C\u6BCF\u500B\u8CC7\u6599\u4F86\u6E90\u4E00\u4EFD\u5C0D\u61C9\u8A2D\u5B9A\uFF0C\u6240\u6709\u5DDE\u5171\u7528\u540C\u4E00\u500B\u8CC7\u6599\u7D50\u69CB\u3002","\u5716\u78DA\u6709 ETag \u548C Cache-Control\u3001304 \u56DE\u61C9\u548C LRU \u5FEB\u53D6\uFF1B\u6574\u5408\u6E2C\u8A66\u76F4\u63A5\u5C0D PostGIS \u8DD1\u771F\u6B63\u7684 SQL\u3002"],decisions:["\u5728\u8CC7\u6599\u5EAB\u88E1\u7528\u6709\u7D22\u5F15\u7684\u6B04\u4F4D\u7BE9\u9078\uFF0C\u6BCF\u7A2E\u7BE9\u9078\u7D44\u5408\u90FD\u662F\u53EF\u5FEB\u53D6\u7684\u5716\u78DA\u7DB2\u5740\u3002","\u5E7E\u4F55\u8CC7\u6599\u9810\u5148\u8F49\u6210\u5730\u5716\u6295\u5F71\uFF0C\u4E26\u5EFA\u7ACB GiST \u548C trigram \u7D22\u5F15\u3002","\u4E0B\u4E00\u6B65\uFF1AMapLibre \u524D\u7AEF\uFF0C\u4EE5\u53CA\u6253\u5305\u6210\u55AE\u4E00 PMTiles \u6A94\u7684\u96E2\u7DDA\u5730\u5716\u3002"]}}},{id:"personal_blog_with_markdown",title:"personal_blog_with_markdown",repository:"https://github.com/Sheng-wei-Tsai/personal_blog_with_markdown"},{id:"practical-prompt-engineering-code-exercise",title:"practical-prompt-engineering-code-exercise",repository:"https://github.com/Sheng-wei-Tsai/practical-prompt-engineering-code-exercise"},{id:"python-asteroids-game",title:"python-asteroids-game",repository:"https://github.com/Sheng-wei-Tsai/python-asteroids-game"},{id:"todos",title:"todos",repository:"https://github.com/Sheng-wei-Tsai/todos"},{id:"webflyx",title:"webflyx",repository:"https://github.com/Sheng-wei-Tsai/webflyx"}];var Yt={note:"Shared by src/blender/islands.py and the ride. Three.js ground coordinates [x, z]; Blender uses (x, -z). Rects are [x0, x1, z0, z1]. The bike may go anywhere on land a little short of the water, plus the ride polygons (roads, pier and bridge that leave the land), but never inside noride rects (the street's own buildings). Pads are project squares: stop on one and the ride opens its link.",split:8.5,australiaOffset:[40,115],start:[-36.5,2.65],letters:{text:"HENRY TSAI",x:-38,z:9.4},islands:[{name:"\u53F0\u7063",strip:[-42,8.9,-6.2,6.2],noride:[[-42.2,9.1,-6.4,.45]],land:[[-135,16],[-126,13],[-121.4,8],[-121.6,0],[-122.4,-9],[-125.5,-17],[-132,-24],[-124,-22.5],[-111.3,-27],[-93.6,-29],[-68,-33.2],[-37.2,-42.7],[-9.5,-47.2],[18.1,-45.1],[50.1,-42.2],[65,-49.1],[77.4,-53.8],[79.9,-45.4],[65.7,-28.2],[60.3,-21.8],[59.8,-10.8],[57.2,5.5],[39.9,25.3],[31,36.2],[18.3,37.8],[-1.6,45.2],[-28.6,44.3],[-45.3,44.1],[-73.3,41.4],[-92.4,38.5],[-110.7,34.3],[-128.2,19.7]],ride:[[[-117,-19],[-100,-19],[-100,.6],[-120,.6],[-120.5,-6]],[[-130.5,-1.05],[-119,-1.05],[-119,1.05],[-130.5,1.05]]],blocks:[[-8.9,8.9,-7,.4],[-6,18,11,26],[-96,-88,24,31]],runway:{x0:-48,x1:2,z:32,touchdown:-44,liftoff:-40,park:-12,apron:[-44,-10,26.6,28.5]},roads:[[-104,-41.92,.1,6.1],[8.85,46,.1,6.1],[-23,-19,6.1,26.6]],paved:[[-121,-104,-18,.1],[-104,-84,11.6,15.9],[-81,-47.5,9.6,19.4]],harbour:{pier:[-131,-120.8,-1.2,1.2],lighthouse:[-114,-15],boats:[[-126.5,-5],[-127,5.5],[-124.8,10]]},market:{x0:-104,x1:-84,lane:[12,15.5],gap:[-95,-92]},kiosk:[29,31.6,7.2,9.2],track:{width:4.4,start:23,ctrl:[[-118,20],[-115.3,10.3],[-115.6,-.3],[-111,-10],[-105,-20.5],[-92.8,-23.1],[-66.6,-27.3],[-35.8,-36.8],[-9.2,-41.2],[17.6,-39.1],[51.2,-36.1],[60,-40.5],[67,-41],[65,-33],[54.4,-24.1],[53.8,-11.4],[51.5,2.9],[35.3,21.4],[27.9,30.5],[16.9,31.9],[-2.6,41.4],[-28.5,40.6],[-45,38.1],[-72.6,35.4],[-91.3,34.2],[-108,28.8]]},spine:[[-100,-17],[-70,-19],[-40,-25],[-10,-29],[20,-29],[42,-25],[54,-32]],flat:[[-42,9,-6.2,6.2],[-104,46,.1,6.1],[-48,2,28.5,35.5],[-44,-10,26.6,28.5],[-42,-28,21,26.6],[-104,-84,12,15.9],[-96,-88,22.8,31],[-6,18,11,26],[18.6,22.6,12,15],[10,22.5,-10.6,-6.4],[29,31.6,7.2,9.2],[-81,-47.5,9.6,19.4],[-121,-104,-18,.1],[-115.5,-112.5,-16.5,-13.5],[-23,-19,6.1,26.6],[-44,-30,7,12]]},{name:"\u6FB3\u6D32",strip:[48.64,77,106.15,121.2],noride:[[57.2,77.2,105.9,115.45]],land:[[57.2,84],[84,80],[112,84],[138,96],[156,116],[160,140],[152,166],[134,190],[106,204],[80,208],[62,202],[57.2,192],[57.2,121.15],[76.95,121.15],[76.95,108.85],[57.2,108.85]],bank:[[27,110],[30,90],[48.6,88],[48.6,156],[36,154],[28,134]],ride:[[[57.4,115.45],[141,115.45],[154.5,125],[158,140],[150.5,165],[133,188.5],[106,202.5],[80,206.3],[62.5,200.3],[57.6,191.5]],[[48.4,116.45],[57.6,116.45],[57.6,120.65],[48.4,120.65]],[[28.5,115.45],[48.6,115.45],[48.6,154],[37,152.5],[29,134]]],blocks:[[70,84,134.6,141],[87.5,90.5,136.5,139.5],[118,134,140,150]],runway:{x0:62,x1:108,z:148,touchdown:66,liftoff:70,park:94,apron:[64,100,141,144.5]},roads:[[76.9,141,115.3,121.1],[28.5,48.7,115.3,121.1],[79,83,121.1,134.6],[83,88,130.6,134.6],[84.4,87.4,134.6,141]],paved:[[110,133.5,123.4,134.6]],beach:[[86,198],[128,184],[131,187.5],[106,200.5],[84,204.5]],lifeguard:[110,193.5]}],pads:[{repo:"learnforge",title:"LearnForge",blurb:"A native macOS learning agent with an anti-slop wiki, spaced-repetition reviews and its own MCP server.",stack:"Rust \xB7 Tauri v2 \xB7 MCP",url:"https://github.com/Sheng-wei-Tsai/learnforge",colour:"#d1653c",x:-78,z:15.4},{repo:"neoquest.nvim",title:"NeoQuest",blurb:"Learn Neovim through RPG missions that check real edits in your own editor.",stack:"Lua \xB7 Neovim",url:"https://github.com/Sheng-wei-Tsai/neoquest.nvim",colour:"#4f8a5b",x:-73.4,z:15.4},{repo:"devfolio-advisor",title:"Devfolio Advisor",blurb:"GitHub portfolio feedback from three AI advisors, streamed, with a checklist that persists.",stack:"Next.js \xB7 Supabase \xB7 AI",url:"https://github.com/Sheng-wei-Tsai/devfolio-advisor",colour:"#3d6f9e",x:-68.8,z:15.4},{repo:"rebuild_motor_studio_ecommerce",title:"Haofada Motor Studio",blurb:"A Taipei motorcycle shop: services, used bikes and a parts-to-stock inventory workflow.",stack:"TypeScript \xB7 Next.js \xB7 Supabase",url:"https://github.com/Sheng-wei-Tsai/rebuild_motor_studio_ecommerce",colour:"#a8413a",x:-64.2,z:15.4},{repo:"ann-hostel-ayutthaya",title:"UNIT 2 Hostel",blurb:"Hostel bookings across nights, with a concurrency test guarding the last bed.",stack:"Next.js \xB7 PostgreSQL",url:"https://github.com/Sheng-wei-Tsai/ann-hostel-ayutthaya",colour:"#c48a2c",x:-59.6,z:15.4},{repo:"ozexplore",title:"OzExplore",blurb:"A fast map of Australia's mineral deposits and mining tenements, served as vector tiles straight from PostGIS.",stack:"Go \xB7 PostGIS \xB7 Vector tiles",url:"https://github.com/Sheng-wei-Tsai/ozexplore",colour:"#8a6a3c",x:-55,z:15.4},{repo:"Sheng-wei-Tsai",title:"All my repositories",blurb:"Everything else I build, learn and ship lives on GitHub.",stack:"github.com/Sheng-wei-Tsai",url:"https://github.com/Sheng-wei-Tsai",colour:"#2b2f33",x:-50.4,z:15.4},{repo:"gradland",title:"Gradland",blurb:"Career tools for international IT graduates in Australia, with evaluated AI r\xE9sum\xE9 feedback.",stack:"Next.js \xB7 Supabase \xB7 LLM evals",url:"https://github.com/Sheng-wei-Tsai/gradland-showcase",colour:"#2f7d78",x:114,z:130.4},{repo:"bank-rate-radar",title:"Bank Rate Radar",blurb:"Australian home-loan and savings rates from the Consumer Data Right APIs, with change history.",stack:"Python \xB7 FastAPI \xB7 Postgres",url:"https://github.com/Sheng-wei-Tsai/bank-rate-radar",colour:"#7a4f9a",x:121.5,z:130.4},{repo:"two-shores-portfolio",title:"This world",blurb:"The source of this ride: Blender scripts, Three.js and cannon-es physics.",stack:"JavaScript \xB7 Three.js \xB7 Blender",url:"https://github.com/Sheng-wei-Tsai/two-shores-portfolio",colour:"#b5523b",x:129,z:130.4}]};var op=0,lu=1,ap=2;var hr=1,cp=2,ro=3,ui=0,Dn=1,nn=2,Bi=0,Qs=1,ur=2,hu=3,uu=4,lp=5;var Is=100,hp=101,up=102,dp=103,fp=104,pp=200,mp=201,gp=202,xp=203,bc=204,Mc=205,vp=206,yp=207,_p=208,bp=209,Mp=210,Sp=211,wp=212,Tp=213,Ap=214,Sc=0,wc=1,Tc=2,er=3,Ac=4,Ec=5,Wr=6,Cc=7,Kc=0,Ep=1,Cp=2,di=0,du=1,fu=2,pu=3,fa=4,mu=5,gu=6,xu=7,Kh="attached",Rp="detached",vu=300,Ns=301,dr=302,$c=303,Jc=304,pa=306,Ps=1e3,Qn=1001,qr=1002,Qt=1003,Qc=1004;var fr=1005;var en=1006,oo=1007;var fi=1008;var kn=1009,yu=1010,_u=1011,ao=1012,el=1013,pi=1014,jn=1015,Ui=1016,tl=1017,nl=1018,co=1020,bu=35902,Mu=35899,Su=1021,wu=1022,Zn=1023,Ei=1026,Fs=1027,il=1028,sl=1029,Ds=1030,rl=1031;var ol=1033,ma=33776,ga=33777,xa=33778,va=33779,al=35840,cl=35841,ll=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37488,ml=37489,ya=37490,gl=37491,xl=37808,vl=37809,yl=37810,_l=37811,bl=37812,Ml=37813,Sl=37814,wl=37815,Tl=37816,Al=37817,El=37818,Cl=37819,Rl=37820,Il=37821,Pl=36492,Ll=36494,Nl=36495,Fl=36283,Dl=36284,_a=36285,Bl=36286;var tr=2300,nr=2301,_c=2302,$h=2303,Jh=2400,Qh=2401,eu=2402,Ip=2500;var Tu=0,ba=1,lo=2,Pp=3200;var Ma=0,Lp=1,us="",Vt="srgb",Ln="srgb-linear",Wo="linear",Lt="srgb";var Js=7680;var tu=519,Np=512,Fp=513,Dp=514,Ul=515,Bp=516,Up=517,Ol=518,Op=519,Rc=35044,Au=35048;var Eu="300 es",li=2e3,Xr=2001;function qg(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Xg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Yr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function zp(){let r=Yr("canvas");return r.style.display="block",r}var wf={},jr=null;function qo(...r){let e="THREE."+r.shift();jr?jr("log",e,...r):console.log(e,...r)}function kp(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function We(...r){r=kp(r);let e="THREE."+r.shift();if(jr)jr("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Qe(...r){r=kp(r);let e="THREE."+r.shift();if(jr)jr("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Ic(...r){let e=r.join(" ");e in wf||(wf[e]=!0,We(...r))}function Vp(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Gp={[Sc]:wc,[Tc]:Wr,[Ac]:Cc,[er]:Ec,[wc]:Sc,[Wr]:Tc,[Cc]:Ac,[Ec]:er},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tf=1234567,Go=Math.PI/180,ir=180/Math.PI;function hi(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[r&255]+En[r>>8&255]+En[r>>16&255]+En[r>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function _t(r,e,t){return Math.max(e,Math.min(t,r))}function Cu(r,e){return(r%e+e)%e}function Yg(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function jg(r,e,t){return r!==e?(t-r)/(e-r):0}function Ho(r,e,t){return(1-t)*r+t*e}function Zg(r,e,t,n){return Ho(r,e,1-Math.exp(-t*n))}function Kg(r,e=1){return e-Math.abs(Cu(r,e*2)-e)}function $g(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Jg(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Qg(r,e){return r+Math.floor(Math.random()*(e-r+1))}function e0(r,e){return r+Math.random()*(e-r)}function t0(r){return r*(.5-Math.random())}function n0(r){r!==void 0&&(Tf=r);let e=Tf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function i0(r){return r*Go}function s0(r){return r*ir}function r0(r){return(r&r-1)===0&&r!==0}function o0(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function a0(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function c0(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),d=s((e-n)/2),u=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*h,c*d,c*u,a*l);break;case"YZY":r.set(c*u,a*h,c*d,a*l);break;case"ZXZ":r.set(c*d,c*u,a*h,a*l);break;case"XZX":r.set(a*h,c*g,c*f,a*l);break;case"YXY":r.set(c*f,a*h,c*g,a*l);break;case"ZYZ":r.set(c*g,c*f,a*h,a*l);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ci(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ft(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ht={DEG2RAD:Go,RAD2DEG:ir,generateUUID:hi,clamp:_t,euclideanModulo:Cu,mapLinear:Yg,inverseLerp:jg,lerp:Ho,damp:Zg,pingpong:Kg,smoothstep:$g,smootherstep:Jg,randInt:Qg,randFloat:e0,randFloatSpread:t0,seededRandom:n0,degToRad:i0,radToDeg:s0,isPowerOfTwo:r0,ceilPowerOfTwo:o0,floorPowerOfTwo:a0,setQuaternionFromProperEuler:c0,normalize:Ft,denormalize:ci},lt=class r{static{r.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(d!==v||c!==u||l!==f||h!==g){let m=c*u+l*f+h*g+d*v;m<0&&(u=-u,f=-f,g=-g,v=-v,m=-m);let x=1-a;if(m<.9995){let p=Math.acos(m),y=Math.sin(p);x=Math.sin(x*p)/y,a=Math.sin(a*p)/y,c=c*x+u*a,l=l*x+f*a,h=h*x+g*a,d=d*x+v*a}else{c=c*x+u*a,l=l*x+f*a,h=h*x+g*a,d=d*x+v*a;let p=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=p,l*=p,h*=p,d*=p}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-a*f,e[t+2]=l*g+h*f+a*u-c*d,e[t+3]=h*g-a*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(s/2),u=c(n/2),f=c(i/2),g=c(s/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class r{static{r.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Af.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Af.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+c*l+o*d-a*h,this.y=n+c*h+a*l-s*d,this.z=i+c*d+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new V,Af=new yn,at=class r{static{r.prototype.isMatrix3=!0}constructor(e,t,n,i,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l)}set(e,t,n,i,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=i[0],m=i[3],x=i[6],p=i[1],y=i[4],b=i[7],T=i[2],w=i[5],I=i[8];return s[0]=o*v+a*p+c*T,s[3]=o*m+a*y+c*w,s[6]=o*x+a*b+c*I,s[1]=l*v+h*p+d*T,s[4]=l*m+h*y+d*w,s[7]=l*x+h*b+d*I,s[2]=u*v+f*p+g*T,s[5]=u*m+f*y+g*w,s[8]=u*x+f*b+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*s,f=l*s-o*c,g=t*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(i*l-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=u*v,e[4]=(h*t-i*c)*v,e[5]=(i*s-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Th.makeScale(e,t)),this}rotate(e){return this.premultiply(Th.makeRotation(-e)),this}translate(e,t){return this.premultiply(Th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Th=new at,Ef=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cf=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function l0(){let r={enabled:!0,workingColorSpace:Ln,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Lt&&(i.r=is(i.r),i.g=is(i.g),i.b=is(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(i.r=Hr(i.r),i.g=Hr(i.g),i.b=Hr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===us?Wo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ic("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ic("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ln]:{primaries:e,whitePoint:n,transfer:Wo,toXYZ:Ef,fromXYZ:Cf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:Ef,fromXYZ:Cf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),r}var pt=l0();function is(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Hr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Rr,Pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rr===void 0&&(Rr=Yr("canvas")),Rr.width=e.width,Rr.height=e.height;let i=Rr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=is(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(is(t[n]/255)*255):t[n]=is(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},h0=0,Zr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ah(i[o].image)):s.push(Ah(i[o]))}else s=Ah(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ah(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Pc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var u0=0,Eh=new V,hn=class r extends Ci{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Qn,i=Qn,s=en,o=fi,a=Zn,c=kn,l=r.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=hi(),this.name="",this.source=new Zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ps:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ps:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=vu;hn.DEFAULT_ANISOTROPY=1;var Dt=class r{static{r.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],v=c[2],m=c[6],x=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,b=(f+1)/2,T=(x+1)/2,w=(h+u)/4,I=(d+v)/4,_=(g+m)/4;return y>b&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=w/n,s=I/n):b>T?b<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(b),n=w/i,s=_/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=I/s,i=_/s),this.set(n,i,s,t),this}let p=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(p)<.001&&(p=1),this.x=(m-g)/p,this.y=(d-v)/p,this.z=(u-h)/p,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lc=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let i={width:e,height:t,depth:n.depth},s=new hn(i),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Zr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Lc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xo=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nc=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ke=class r{static{r.prototype.isMatrix4=!0}constructor(e,t,n,i,s,o,a,c,l,h,d,u,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l,h,d,u,f,g,v,m)}set(e,t,n,i,s,o,a,c,l,h,d,u,f,g,v,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=g,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ir.setFromMatrixColumn(e,0).length(),s=1/Ir.setFromMatrixColumn(e,1).length(),o=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,v=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-v*l,t[9]=-a*c,t[2]=v-u*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,g=l*h,v=l*d;t[0]=u+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,g=l*h,v=l*d;t[0]=u-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,v=a*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+v,t[1]=c*d,t[5]=v*l+u,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-v*d}else if(e.order==="XZY"){let u=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+v,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(d0,e,f0)}lookAt(e,t,n){let i=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Ss.crossVectors(n,Xn),Ss.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Ss.crossVectors(n,Xn)),Ss.normalize(),ja.crossVectors(Xn,Ss),i[0]=Ss.x,i[4]=ja.x,i[8]=Xn.x,i[1]=Ss.y,i[5]=ja.y,i[9]=Xn.y,i[2]=Ss.z,i[6]=ja.z,i[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],x=n[14],p=n[3],y=n[7],b=n[11],T=n[15],w=i[0],I=i[4],_=i[8],S=i[12],R=i[1],C=i[5],F=i[9],N=i[13],O=i[2],L=i[6],D=i[10],k=i[14],X=i[3],K=i[7],se=i[11],ae=i[15];return s[0]=o*w+a*R+c*O+l*X,s[4]=o*I+a*C+c*L+l*K,s[8]=o*_+a*F+c*D+l*se,s[12]=o*S+a*N+c*k+l*ae,s[1]=h*w+d*R+u*O+f*X,s[5]=h*I+d*C+u*L+f*K,s[9]=h*_+d*F+u*D+f*se,s[13]=h*S+d*N+u*k+f*ae,s[2]=g*w+v*R+m*O+x*X,s[6]=g*I+v*C+m*L+x*K,s[10]=g*_+v*F+m*D+x*se,s[14]=g*S+v*N+m*k+x*ae,s[3]=p*w+y*R+b*O+T*X,s[7]=p*I+y*C+b*L+T*K,s[11]=p*_+y*F+b*D+T*se,s[15]=p*S+y*N+b*k+T*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],v=e[7],m=e[11],x=e[15],p=c*f-l*u,y=a*f-l*d,b=a*u-c*d,T=o*f-l*h,w=o*u-c*h,I=o*d-a*h;return t*(v*p-m*y+x*b)-n*(g*p-m*T+x*w)+i*(g*y-v*T+x*I)-s*(g*b-v*w+m*I)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],v=e[13],m=e[14],x=e[15],p=t*a-n*o,y=t*c-i*o,b=t*l-s*o,T=n*c-i*a,w=n*l-s*a,I=i*l-s*c,_=h*v-d*g,S=h*m-u*g,R=h*x-f*g,C=d*m-u*v,F=d*x-f*v,N=u*x-f*m,O=p*N-y*F+b*C+T*R-w*S+I*_;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/O;return e[0]=(a*N-c*F+l*C)*L,e[1]=(i*F-n*N-s*C)*L,e[2]=(v*I-m*w+x*T)*L,e[3]=(u*w-d*I-f*T)*L,e[4]=(c*R-o*N-l*S)*L,e[5]=(t*N-i*R+s*S)*L,e[6]=(m*b-g*I-x*y)*L,e[7]=(h*I-u*b+f*y)*L,e[8]=(o*F-a*R+l*_)*L,e[9]=(n*R-t*F-s*_)*L,e[10]=(g*w-v*b+x*p)*L,e[11]=(d*b-h*w-f*p)*L,e[12]=(a*S-o*C-c*_)*L,e[13]=(t*C-n*S+i*_)*L,e[14]=(v*y-g*T-m*p)*L,e[15]=(h*T-d*y+u*p)*L,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,d=a+a,u=s*l,f=s*h,g=s*d,v=o*h,m=o*d,x=a*d,p=c*l,y=c*h,b=c*d,T=n.x,w=n.y,I=n.z;return i[0]=(1-(v+x))*T,i[1]=(f+b)*T,i[2]=(g-y)*T,i[3]=0,i[4]=(f-b)*w,i[5]=(1-(u+x))*w,i[6]=(m+p)*w,i[7]=0,i[8]=(g+y)*I,i[9]=(m-p)*I,i[10]=(1-(u+v))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinant();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Ir.set(i[0],i[1],i[2]).length(),a=Ir.set(i[4],i[5],i[6]).length(),c=Ir.set(i[8],i[9],i[10]).length();s<0&&(o=-o),ri.copy(this);let l=1/o,h=1/a,d=1/c;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=d,ri.elements[9]*=d,ri.elements[10]*=d,t.setFromRotationMatrix(ri),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,i,s,o,a=li,c=!1){let l=this.elements,h=2*s/(t-e),d=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===li)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Xr)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=li,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===li)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===Xr)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ir=new V,ri=new Ke,d0=new V(0,0,0),f0=new V(1,1,1),Ss=new V,ja=new V,Xn=new V,Rf=new Ke,If=new yn,Ri=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return If.setFromEuler(this),this.setFromQuaternion(If,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},p0=0,Pf=new V,Pr=new yn,$i=new Ke,Za=new V,Fo=new V,m0=new V,g0=new yn,Lf=new V(1,0,0),Nf=new V(0,1,0),Ff=new V(0,0,1),Df={type:"added"},x0={type:"removed"},Lr={type:"childadded",child:null},Ch={type:"childremoved",child:null},qt=class r extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new V,t=new Ri,n=new yn,i=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ke},normalMatrix:{value:new at}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(Lf,e)}rotateY(e){return this.rotateOnAxis(Nf,e)}rotateZ(e){return this.rotateOnAxis(Ff,e)}translateOnAxis(e,t){return Pf.copy(e).applyQuaternion(this.quaternion),this.position.add(Pf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lf,e)}translateY(e){return this.translateOnAxis(Nf,e)}translateZ(e){return this.translateOnAxis(Ff,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Za.copy(e):Za.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Fo,Za,this.up):$i.lookAt(Za,Fo,this.up),this.quaternion.setFromRotationMatrix($i),i&&($i.extractRotation(i.matrixWorld),Pr.setFromRotationMatrix($i),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Df),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(x0),Ch.child=e,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Df),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,e,m0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,g0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};qt.DEFAULT_UP=new V(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bt=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},v0={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),x=this._getHandJoint(l,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v0)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function Rh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=pt.workingColorSpace){if(e=Cu(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Rh(o,s,e+1/3),this.g=Rh(o,s,e),this.b=Rh(o,s,e-1/3)}return pt.colorSpaceToWorking(this,i),this}setStyle(e,t=Vt){function n(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Hp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return pt.workingToColorSpace(Cn.copy(this),e),Math.round(_t(Cn.r*255,0,255))*65536+Math.round(_t(Cn.g*255,0,255))*256+Math.round(_t(Cn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,i=Cn.g,s=Cn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Vt){pt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,i=Cn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+t,ws.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ws),e.getHSL(Ka);let n=Ho(ws.h,Ka.h,t),i=Ho(ws.s,Ka.s,t),s=Ho(ws.l,Ka.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new ke;ke.NAMES=Hp;var jo=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new V,Ji=new V,Ih=new V,Qi=new V,Nr=new V,Fr=new V,Bf=new V,Ph=new V,Lh=new V,Nh=new V,Fh=new Dt,Dh=new Dt,Bh=new Dt,Rs=class r{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),oi.subVectors(e,t),i.cross(oi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){oi.subVectors(i,t),Ji.subVectors(n,t),Ih.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Ji),c=oi.dot(Ih),l=Ji.dot(Ji),h=Ji.dot(Ih),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return Fh.setScalar(0),Dh.setScalar(0),Bh.setScalar(0),Fh.fromBufferAttribute(e,t),Dh.fromBufferAttribute(e,n),Bh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Fh,s.x),o.addScaledVector(Dh,s.y),o.addScaledVector(Bh,s.z),o}static isFrontFacing(e,t,n,i){return oi.subVectors(n,t),Ji.subVectors(e,t),oi.cross(Ji).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),oi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Nr.subVectors(i,n),Fr.subVectors(s,n),Ph.subVectors(e,n);let c=Nr.dot(Ph),l=Fr.dot(Ph);if(c<=0&&l<=0)return t.copy(n);Lh.subVectors(e,i);let h=Nr.dot(Lh),d=Fr.dot(Lh);if(h>=0&&d<=h)return t.copy(i);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Nr,o);Nh.subVectors(e,s);let f=Nr.dot(Nh),g=Fr.dot(Nh);if(g>=0&&f<=g)return t.copy(s);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Fr,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Bf.subVectors(s,i),a=(d-h)/(d-h+(f-g)),t.copy(i).addScaledVector(Bf,a);let x=1/(m+v+u);return o=v*x,a=u*x,t.copy(n).addScaledVector(Nr,o).addScaledVector(Fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},un=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(s,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$a.copy(n.boundingBox)),$a.applyMatrix4(e.matrixWorld),this.union($a)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Do),Ja.subVectors(this.max,Do),Dr.subVectors(e.a,Do),Br.subVectors(e.b,Do),Ur.subVectors(e.c,Do),Ts.subVectors(Br,Dr),As.subVectors(Ur,Br),js.subVectors(Dr,Ur);let t=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-js.z,js.y,Ts.z,0,-Ts.x,As.z,0,-As.x,js.z,0,-js.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-js.y,js.x,0];return!Uh(t,Dr,Br,Ur,Ja)||(t=[1,0,0,0,1,0,0,0,1],!Uh(t,Dr,Br,Ur,Ja))?!1:(Qa.crossVectors(Ts,As),t=[Qa.x,Qa.y,Qa.z],Uh(t,Dr,Br,Ur,Ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new V,new V,new V,new V,new V,new V,new V,new V],ai=new V,$a=new un,Dr=new V,Br=new V,Ur=new V,Ts=new V,As=new V,js=new V,Do=new V,Ja=new V,Qa=new V,Zs=new V;function Uh(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Zs.fromArray(r,s);let a=i.x*Math.abs(Zs.x)+i.y*Math.abs(Zs.y)+i.z*Math.abs(Zs.z),c=e.dot(Zs),l=t.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var on=new V,ec=new lt,y0=0,jt=class extends Ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix3(e),this.setXY(t,ec.x,ec.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rc&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var Zo=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ko=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},_0=new un,Bo=new V,Oh=new V,Un=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bo.subVectors(e,this.center);let t=Bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Bo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bo.copy(e.center).add(Oh)),this.expandByPoint(Bo.copy(e.center).sub(Oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},b0=0,Jn=new Ke,zh=new qt,Or=new V,Yn=new un,Uo=new un,xn=new V,tn=class r extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qg(e)?Ko:Zo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new at().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return zh.lookAt(e),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Yn.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(Yn.min,Uo.min),Yn.expandByPoint(xn),xn.addVectors(Yn.max,Uo.max),Yn.expandByPoint(xn)):(Yn.expandByPoint(Uo.min),Yn.expandByPoint(Uo.max))}Yn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)xn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(xn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)xn.fromBufferAttribute(a,l),c&&(Or.fromBufferAttribute(e,l),xn.add(Or)),i=Math.max(i,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let _=0;_<n.count;_++)a[_]=new V,c[_]=new V;let l=new V,h=new V,d=new V,u=new lt,f=new lt,g=new lt,v=new V,m=new V;function x(_,S,R){l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,R),u.fromBufferAttribute(s,_),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,R),h.sub(l),d.sub(l),f.sub(u),g.sub(u);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[_].add(v),a[S].add(v),a[R].add(v),c[_].add(m),c[S].add(m),c[R].add(m))}let p=this.groups;p.length===0&&(p=[{start:0,count:e.count}]);for(let _=0,S=p.length;_<S;++_){let R=p[_],C=R.start,F=R.count;for(let N=C,O=C+F;N<O;N+=3)x(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new V,b=new V,T=new V,w=new V;function I(_){T.fromBufferAttribute(i,_),w.copy(T);let S=a[_];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),b.crossVectors(w,S);let C=b.dot(c[_])<0?-1:1;o.setXYZW(_,y.x,y.y,y.z,C)}for(let _=0,S=p.length;_<S;++_){let R=p[_],C=R.start,F=R.count;for(let N=C,O=C+F;N<O;N+=3)I(e.getX(N+0)),I(e.getX(N+1)),I(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new V,s=new V,o=new V,a=new V,c=new V,l=new V,h=new V,d=new V;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let x=0;x<h;x++)u[g++]=l[f++]}return new jt(u,h,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rc,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new V,Jr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array),s=Ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},M0=0,Fn=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Qs,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Mc,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bc&&(n.blendSrc=this.blendSrc),this.blendDst!==Mc&&(n.blendDst=this.blendDst),this.blendEquation!==Is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ts=new V,kh=new V,tc=new V,Es=new V,Vh=new V,nc=new V,Gh=new V,sr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){kh.copy(e).add(t).multiplyScalar(.5),tc.copy(t).sub(e).normalize(),Es.copy(this.origin).sub(kh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(tc),a=Es.dot(this.direction),c=-Es.dot(tc),l=Es.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=s*h,d>=0)if(u>=-g)if(u<=g){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(kh).addScaledVector(tc,u),f}intersectSphere(e,t){ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),i=ts.dot(ts)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,i,s){Vh.subVectors(t,e),nc.subVectors(n,e),Gh.crossVectors(Vh,nc);let o=this.direction.dot(Gh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Es.subVectors(this.origin,e);let c=a*this.direction.dot(nc.crossVectors(Es,nc));if(c<0)return null;let l=a*this.direction.dot(Vh.cross(Es));if(l<0||c+l>o)return null;let h=-a*Es.dot(Gh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Uf=new Ke,Ks=new sr,ic=new Un,Of=new V,sc=new V,rc=new V,oc=new V,Hh=new V,ac=new V,zf=new V,cc=new V,st=class extends qt{constructor(e=new tn,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){ac.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],d=s[c];h!==0&&(Hh.fromBufferAttribute(d,e),o?ac.addScaledVector(Hh,h):ac.addScaledVector(Hh.sub(t),h))}t.add(ac)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(s),Ks.copy(e.ray).recast(e.near),!(ic.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(ic,Of)===null||Ks.origin.distanceToSquared(Of)>(e.far-e.near)**2))&&(Uf.copy(s).invert(),Ks.copy(e.ray).applyMatrix4(Uf),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],x=o[m.materialIndex],p=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=p,T=y;b<T;b+=3){let w=a.getX(b),I=a.getX(b+1),_=a.getX(b+2);i=lc(this,x,e,n,l,h,d,w,I,_),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,x=v;m<x;m+=3){let p=a.getX(m),y=a.getX(m+1),b=a.getX(m+2);i=lc(this,o,e,n,l,h,d,p,y,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],x=o[m.materialIndex],p=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=p,T=y;b<T;b+=3){let w=b,I=b+1,_=b+2;i=lc(this,x,e,n,l,h,d,w,I,_),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,x=v;m<x;m+=3){let p=m,y=m+1,b=m+2;i=lc(this,o,e,n,l,h,d,p,y,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function S0(r,e,t,n,i,s,o,a){let c;if(e.side===Dn?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===ui,a),c===null)return null;cc.copy(a),cc.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(cc);return l<t.near||l>t.far?null:{distance:l,point:cc.clone(),object:r}}function lc(r,e,t,n,i,s,o,a,c,l){r.getVertexPosition(a,sc),r.getVertexPosition(c,rc),r.getVertexPosition(l,oc);let h=S0(r,e,t,n,sc,rc,oc,zf);if(h){let d=new V;Rs.getBarycoord(zf,sc,rc,oc,d),i&&(h.uv=Rs.getInterpolatedAttribute(i,a,c,l,d,new lt)),s&&(h.uv1=Rs.getInterpolatedAttribute(s,a,c,l,d,new lt)),o&&(h.normal=Rs.getInterpolatedAttribute(o,a,c,l,d,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new V,materialIndex:0};Rs.getNormal(sc,rc,oc,u.normal),h.face=u,h.barycoord=d}return h}var Oo=new Dt,kf=new Dt,Vf=new Dt,w0=new Dt,Gf=new Ke,hc=new V,Wh=new Un,Hf=new Ke,qh=new sr,$o=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kh,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,hc),this.boundingBox.expandByPoint(hc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,hc),this.boundingSphere.expandByPoint(hc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wh.copy(this.boundingSphere),Wh.applyMatrix4(i),e.ray.intersectsSphere(Wh)!==!1&&(Hf.copy(i).invert(),qh.copy(e.ray).applyMatrix4(Hf),!(this.boundingBox!==null&&qh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,qh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rp?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;kf.fromBufferAttribute(i.attributes.skinIndex,e),Vf.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Oo.copy(t),t.set(0,0,0,0)):(Oo.set(...t,1),t.set(0,0,0)),Oo.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=Vf.getComponent(s);if(o!==0){let a=kf.getComponent(s);Gf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(w0.copy(Oo).applyMatrix4(Gf),o)}}return t.isVector4&&(t.w=Oo.w),t.applyMatrix4(this.bindMatrixInverse)}},Qr=class extends qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},eo=class extends hn{constructor(e=null,t=1,n=1,i,s,o,a,c,l=Qt,h=Qt,d,u){super(null,o,a,c,l,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wf=new Ke,T0=new Ke,Jo=class r{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:T0;Wf.multiplyMatrices(a,t[s]),Wf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new eo(t,e,e,Zn,jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(We("Skeleton: No bone found with UUID:",s),o=new Qr),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ls=class extends jt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zr=new Ke,qf=new Ke,uc=[],Xf=new un,A0=new Ke,zo=new st,ko=new Un,Ii=class extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,A0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zr),Xf.copy(e.boundingBox).applyMatrix4(zr),this.boundingBox.union(Xf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zr),ko.copy(e.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(n),e.ray.intersectsSphere(ko)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,zr),qf.multiplyMatrices(n,zr),zo.matrixWorld=qf,zo.raycast(e,uc);for(let o=0,a=uc.length;o<a;o++){let c=uc[o];c.instanceId=s,c.object=this,t.push(c)}uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new eo(new Float32Array(i*this.count),i,this.count,il,jn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;return s[c]=a,s.set(n,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xh=new V,E0=new V,C0=new at,Ti=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Xh.subVectors(n,t).cross(E0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Xh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||C0.getNormalMatrix(e),i=this.coplanarPoint(Xh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$s=new Un,R0=new lt(.5,.5),dc=new V,to=class{constructor(e=new Ti,t=new Ti,n=new Ti,i=new Ti,s=new Ti,o=new Ti){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],d=s[5],u=s[6],f=s[7],g=s[8],v=s[9],m=s[10],x=s[11],p=s[12],y=s[13],b=s[14],T=s[15];if(i[0].setComponents(l-o,f-h,x-g,T-p).normalize(),i[1].setComponents(l+o,f+h,x+g,T+p).normalize(),i[2].setComponents(l+a,f+d,x+v,T+y).normalize(),i[3].setComponents(l-a,f-d,x-v,T-y).normalize(),n)i[4].setComponents(c,u,m,b).normalize(),i[5].setComponents(l-c,f-u,x-m,T-b).normalize();else if(i[4].setComponents(l-c,f-u,x-m,T-b).normalize(),t===li)i[5].setComponents(l+c,f+u,x+m,T+b).normalize();else if(t===Xr)i[5].setComponents(c,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);let t=R0.distanceTo(e.center);return $s.radius=.7071067811865476+t,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(dc.x=i.normal.x>0?e.max.x:e.min.x,dc.y=i.normal.y>0?e.max.y:e.min.y,dc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var no=class extends Fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fc=new V,Dc=new V,Yf=new Ke,Vo=new sr,fc=new Un,Yh=new V,jf=new V,rr=class extends qt{constructor(e=new tn,t=new no){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Fc.fromBufferAttribute(t,i-1),Dc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Fc.distanceTo(Dc);e.setAttribute("lineDistance",new Rt(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(i),fc.radius+=s,e.ray.intersectsSphere(fc)===!1)return;Yf.copy(i).invert(),Vo.copy(e.ray).applyMatrix4(Yf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){let x=h.getX(v),p=h.getX(v+1),y=pc(this,e,Vo,c,x,p,v);y&&t.push(y)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),x=pc(this,e,Vo,c,v,m,g-1);x&&t.push(x)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){let x=pc(this,e,Vo,c,v,v+1,v);x&&t.push(x)}if(this.isLineLoop){let v=pc(this,e,Vo,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function pc(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(Fc.fromBufferAttribute(a,i),Dc.fromBufferAttribute(a,s),t.distanceSqToSegment(Fc,Dc,Yh,jf)>n)return;Yh.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Yh);if(!(l<e.near||l>e.far))return{distance:l,point:jf.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Zf=new V,Kf=new V,Qo=class extends rr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Zf.fromBufferAttribute(t,i),Kf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Zf.distanceTo(Kf);e.setAttribute("lineDistance",new Rt(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ea=class extends rr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},io=class extends Fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$f=new Ke,nu=new sr,mc=new Un,gc=new V,ta=class extends qt{constructor(e=new tn,t=new io){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mc.copy(n.boundingSphere),mc.applyMatrix4(i),mc.radius+=s,e.ray.intersectsSphere(mc)===!1)return;$f.copy(i).invert(),nu.copy(e.ray).applyMatrix4($f);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=u,v=f;g<v;g++){let m=l.getX(g);gc.fromBufferAttribute(d,m),Jf(gc,m,c,i,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,v=f;g<v;g++)gc.fromBufferAttribute(d,g),Jf(gc,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Jf(r,e,t,n,i,s,o){let a=nu.distanceSqToPoint(r);if(a<t){let c=new V;nu.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var na=class extends hn{constructor(e=[],t=Ns,n,i,s,o,a,c,l,h){super(e,t,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ss=class extends hn{constructor(e,t,n,i,s,o,a,c,l){super(e,t,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends hn{constructor(e,t,n=pi,i,s,o,a=Qt,c=Qt,l,h=Ei,d=1){if(h!==Ei&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bc=class extends rs{constructor(e,t=pi,n=Ns,i,s,o=Qt,a=Qt,c,l=Ei){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ia=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$t=class r extends tn{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(d,2));function g(v,m,x,p,y,b,T,w,I,_,S){let R=b/I,C=T/_,F=b/2,N=T/2,O=w/2,L=I+1,D=_+1,k=0,X=0,K=new V;for(let se=0;se<D;se++){let ae=se*C-N;for(let te=0;te<L;te++){let Le=te*R-F;K[v]=Le*p,K[m]=ae*y,K[x]=O,l.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[x]=w>0?1:-1,h.push(K.x,K.y,K.z),d.push(te/I),d.push(1-se/_),k+=1}}for(let se=0;se<_;se++)for(let ae=0;ae<I;ae++){let te=u+ae+L*se,Le=u+ae+L*(se+1),j=u+(ae+1)+L*(se+1),re=u+(ae+1)+L*se;c.push(te,Le,re),c.push(Le,j,re),X+=6}a.addGroup(f,X,S),f+=X,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var os=class r extends tn{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],f=[],g=0,v=[],m=n/2,x=0;p(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Rt(d,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(f,2));function p(){let b=new V,T=new V,w=0,I=(t-e)/n;for(let _=0;_<=s;_++){let S=[],R=_/s,C=R*(t-e)+e;for(let F=0;F<=i;F++){let N=F/i,O=N*c+a,L=Math.sin(O),D=Math.cos(O);T.x=C*L,T.y=-R*n+m,T.z=C*D,d.push(T.x,T.y,T.z),b.set(L,I,D).normalize(),u.push(b.x,b.y,b.z),f.push(N,1-R),S.push(g++)}v.push(S)}for(let _=0;_<i;_++)for(let S=0;S<s;S++){let R=v[S][_],C=v[S+1][_],F=v[S+1][_+1],N=v[S][_+1];(e>0||S!==0)&&(h.push(R,C,N),w+=3),(t>0||S!==s-1)&&(h.push(C,F,N),w+=3)}l.addGroup(x,w,0),x+=w}function y(b){let T=g,w=new lt,I=new V,_=0,S=b===!0?e:t,R=b===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),g++;let C=g;for(let F=0;F<=i;F++){let O=F/i*c+a,L=Math.cos(O),D=Math.sin(O);I.x=S*D,I.y=m*R,I.z=S*L,d.push(I.x,I.y,I.z),u.push(0,R,0),w.x=L*.5+.5,w.y=D*.5*R+.5,f.push(w.x,w.y),g++}for(let F=0;F<i;F++){let N=T+F,O=C+F;b===!0?h.push(O,O+1,N):h.push(O+1,O,N),_+=3}l.addGroup(x,_,b===!0?1:2),x+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},as=class r extends os{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Uc=class r extends tn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(s.slice(),3)),this.setAttribute("uv",new Rt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(p){let y=new V,b=new V,T=new V;for(let w=0;w<t.length;w+=3)f(t[w+0],y),f(t[w+1],b),f(t[w+2],T),c(y,b,T,p)}function c(p,y,b,T){let w=T+1,I=[];for(let _=0;_<=w;_++){I[_]=[];let S=p.clone().lerp(b,_/w),R=y.clone().lerp(b,_/w),C=w-_;for(let F=0;F<=C;F++)F===0&&_===w?I[_][F]=S:I[_][F]=S.clone().lerp(R,F/C)}for(let _=0;_<w;_++)for(let S=0;S<2*(w-_)-1;S++){let R=Math.floor(S/2);S%2===0?(u(I[_][R+1]),u(I[_+1][R]),u(I[_][R])):(u(I[_][R+1]),u(I[_+1][R+1]),u(I[_+1][R]))}}function l(p){let y=new V;for(let b=0;b<s.length;b+=3)y.x=s[b+0],y.y=s[b+1],y.z=s[b+2],y.normalize().multiplyScalar(p),s[b+0]=y.x,s[b+1]=y.y,s[b+2]=y.z}function h(){let p=new V;for(let y=0;y<s.length;y+=3){p.x=s[y+0],p.y=s[y+1],p.z=s[y+2];let b=m(p)/2/Math.PI+.5,T=x(p)/Math.PI+.5;o.push(b,1-T)}g(),d()}function d(){for(let p=0;p<o.length;p+=6){let y=o[p+0],b=o[p+2],T=o[p+4],w=Math.max(y,b,T),I=Math.min(y,b,T);w>.9&&I<.1&&(y<.2&&(o[p+0]+=1),b<.2&&(o[p+2]+=1),T<.2&&(o[p+4]+=1))}}function u(p){s.push(p.x,p.y,p.z)}function f(p,y){let b=p*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let p=new V,y=new V,b=new V,T=new V,w=new lt,I=new lt,_=new lt;for(let S=0,R=0;S<s.length;S+=9,R+=6){p.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),b.set(s[S+6],s[S+7],s[S+8]),w.set(o[R+0],o[R+1]),I.set(o[R+2],o[R+3]),_.set(o[R+4],o[R+5]),T.copy(p).add(y).add(b).divideScalar(3);let C=m(T);v(w,R+0,p,C),v(I,R+2,y,C),v(_,R+4,b,C)}}function v(p,y,b,T){T<0&&p.x===1&&(o[y]=p.x-1),b.x===0&&b.z===0&&(o[y]=T/2/Math.PI+.5)}function m(p){return Math.atan2(p.z,-p.x)}function x(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}};var sa=class r extends Uc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var _n=class r extends tn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=e/a,u=t/c,f=[],g=[],v=[],m=[];for(let x=0;x<h;x++){let p=x*u-o;for(let y=0;y<l;y++){let b=y*d-s;g.push(b,-p,0),v.push(0,0,1),m.push(y/a),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let p=0;p<a;p++){let y=p+l*x,b=p+l*(x+1),T=p+1+l*(x+1),w=p+1+l*x;f.push(y,b,w),f.push(b,T,w)}this.setIndex(f),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};function pr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Qf(i))i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Qf(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Rn(r){let e={};for(let t=0;t<r.length;t++){let n=pr(r[t]);for(let i in n)e[i]=n[i]}return e}function Qf(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function I0(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Ru(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Wp={clone:pr,merge:Rn},P0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=L0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=I0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Oc=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ot=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},On=class extends Ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ra=class extends Fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Kc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zc=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kc=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xc(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function N0(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ep(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)i[o++]=r[a+c]}return i}function qp(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var Pi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vc=class extends Pi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qh:s=e,a=2*t-n;break;case eu:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qh:o=e,c=2*n-t;break;case eu:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,m=v*g,x=-u*m+2*u*v-u*g,p=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,y=(-1-f)*m+(1.5+f)*v+.5*g,b=f*m-f*v;for(let T=0;T!==a;++T)s[T]=x*o[h+T]+p*o[l+T]+y*o[c+T]+b*o[d+T];return s}},Gc=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*d+o[c+u]*h;return s}},Hc=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Wc=class extends Pi{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.settings||this.DefaultSettings_,d=h.inTangents,u=h.outTangents;if(!d||!u){let v=(n-t)/(i-t),m=1-v;for(let x=0;x!==a;++x)s[x]=o[l+x]*m+o[c+x]*v;return s}let f=a*2,g=e-1;for(let v=0;v!==a;++v){let m=o[l+v],x=o[c+v],p=g*f+v*2,y=u[p],b=u[p+1],T=e*f+v*2,w=d[T],I=d[T+1],_=(n-t)/(i-t),S,R,C,F,N;for(let O=0;O<8;O++){S=_*_,R=S*_,C=1-_,F=C*C,N=F*C;let D=N*t+3*F*_*y+3*C*S*w+R*i-n;if(Math.abs(D)<1e-10)break;let k=3*F*(y-t)+6*C*_*(w-y)+3*S*(i-w);if(Math.abs(k)<1e-10)break;_=_-D/k,_=Math.max(0,Math.min(1,_))}s[v]=N*m+3*F*_*b+3*C*S*I+R*x}return s}},zn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xc(t,this.TimeBufferType),this.values=xc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xc(e.times,Array),values:xc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case tr:t=this.InterpolantFactoryMethodDiscrete;break;case nr:t=this.InterpolantFactoryMethodLinear;break;case _c:t=this.InterpolantFactoryMethodSmooth;break;case $h:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return nr;case this.InterpolantFactoryMethodSmooth:return _c;case this.InterpolantFactoryMethodBezier:return $h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Qe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Qe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Xg(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===_c,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[u+g]||v!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=nr;var cs=class extends zn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=tr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}};oa.prototype.ValueTypeName="color";var Li=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}};Li.prototype.ValueTypeName="number";var qc=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)yn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ni=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new qc(this.times,this.values,this.getValueSize(),e)}};Ni.prototype.ValueTypeName="quaternion";Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends zn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=tr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends zn{constructor(e,t,n,i){super(e,t,n,i)}};Fi.prototype.ValueTypeName="vector";var aa=class{constructor(e="",t=-1,n=[],i=Ip){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(D0(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(zn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let h=N0(c);c=ep(c,1,h),l=ep(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new Li(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(s);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(We("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Qe("AnimationClip: No animation in JSONLoader data."),null;let n=function(d,u,f,g,v){if(f.length!==0){let m=[],x=[];qp(f,m,x,g),m.length!==0&&v.push(new d(u,m,x))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let d=0;d<l.length;d++){let u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let f={},g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let v=0;v<u[g].morphTargets.length;v++)f[u[g].morphTargets[v]]=-1;for(let v in f){let m=[],x=[];for(let p=0;p!==u[g].morphTargets.length;++p){let y=u[g];m.push(y.time),x.push(y.morphTarget===v?1:0)}i.push(new Li(".morphTargetInfluence["+v+"]",m,x))}c=f.length*o}else{let f=".bones["+t[d].name+"]";n(Fi,f+".position",u,"pos",i),n(Ni,f+".quaternion",u,"rot",i),n(Fi,f+".scale",u,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function F0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Li;case"vector":case"vector2":case"vector3":case"vector4":return Fi;case"color":return oa;case"quaternion":return Ni;case"bool":case"boolean":return cs;case"string":return ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function D0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=F0(r.type);if(r.times===void 0){let t=[],n=[];qp(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Ai={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(tp(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!tp(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function tp(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Xc=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xp=new Xc,Di=class{constructor(e){this.manager=e!==void 0?e:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Di.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns={},iu=class extends Error{constructor(e,t){super(e),this.response=t}},so=class extends Di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ai.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(ns[e]!==void 0){ns[e].push({onLoad:t,onProgress:n,onError:i});return}ns[e]=[],ns[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ns[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0,v=0,m=new ReadableStream({start(x){p();function p(){d.read().then(({done:y,value:b})=>{if(y)x.close();else{v+=b.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let w=0,I=h.length;w<I;w++){let _=h[w];_.onProgress&&_.onProgress(T)}x.enqueue(b),p()}},y=>{x.error(y)})}}});return new Response(m)}else throw new iu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Ai.add(`file:${e}`,l);let h=ns[e];delete ns[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=ns[e];if(h===void 0)throw this.manager.itemError(e),l;delete ns[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var kr=new WeakMap,Yc=class extends Di{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ai.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=kr.get(o);d===void 0&&(d=[],kr.set(o,d)),d.push({onLoad:t,onError:i})}return o}let a=Yr("img");function c(){h(),t&&t(this);let d=kr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}kr.delete(this),s.manager.itemEnd(e)}function l(d){h(),i&&i(d),Ai.remove(`image:${e}`);let u=kr.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}kr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ai.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var ca=class extends Di{constructor(e){super(e)}load(e,t,n,i){let s=new hn,o=new Yc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},or=class extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},la=class extends or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},jh=new Ke,np=new V,ip=new V,ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;np.setFromMatrixPosition(e.matrixWorld),t.position.copy(np),ip.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ip),t.updateMatrixWorld(),jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jh,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Xr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vc=new V,yc=new yn,wi=new V,ua=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vc,yc,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,yc,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(vc,yc,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,yc,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new V,sp=new lt,rp=new lt,vn=class extends ua{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,sp,rp),t.subVectors(rp,sp)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Go*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},su=class extends ha{constructor(){super(new vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ir*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ar=class extends or{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new su}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ru=class extends ha{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},cr=class extends or{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ei=class extends ua{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ou=class extends ha{constructor(){super(new ei(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var hs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Zh=new WeakMap,da=class extends Di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ai.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{Zh.has(o)===!0?(i&&i(Zh.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){Ai.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e)}).catch(function(l){i&&i(l),Zh.set(c,l),Ai.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ai.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vr=-90,Gr=1,jc=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new vn(Vr,Gr,e,t);i.layers=this.layers,this.add(i);let s=new vn(Vr,Gr,e,t);s.layers=this.layers,this.add(s);let o=new vn(Vr,Gr,e,t);o.layers=this.layers,this.add(o);let a=new vn(Vr,Gr,e,t);a.layers=this.layers,this.add(a);let c=new vn(Vr,Gr,e,t);c.layers=this.layers,this.add(c);let l=new vn(Vr,Gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Zc=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Iu="\\[\\]\\.:\\/",B0=new RegExp("["+Iu+"]","g"),Pu="[^"+Iu+"]",U0="[^"+Iu.replace("\\.","")+"]",O0=/((?:WC+[\/:])*)/.source.replace("WC",Pu),z0=/(WCOD+)?/.source.replace("WCOD",U0),k0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),V0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),G0=new RegExp("^"+O0+z0+k0+V0+"$"),H0=["material","materials","bones","map"],au=class{constructor(e,t,n){let i=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B0,"")}static parseTrackName(e){let t=G0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);H0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=au;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k1=new Float32Array(1);var cu=class r{static{r.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};function Lu(r,e,t,n){let i=W0(n);switch(t){case Su:return r*e;case il:return r*e/i.components*i.byteLength;case sl:return r*e/i.components*i.byteLength;case Ds:return r*e*2/i.components*i.byteLength;case rl:return r*e*2/i.components*i.byteLength;case wu:return r*e*3/i.components*i.byteLength;case Zn:return r*e*4/i.components*i.byteLength;case ol:return r*e*4/i.components*i.byteLength;case ma:case ga:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case xa:case va:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case cl:case hl:return Math.max(r,16)*Math.max(e,8)/4;case al:case ll:return Math.max(r,8)*Math.max(e,8)/2;case ul:case dl:case pl:case ml:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case fl:case ya:case gl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case _l:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case wl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Pl:case Ll:case Nl:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Fl:case Dl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case _a:case Bl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W0(r){switch(r){case kn:case yu:return{byteLength:1,components:1};case ao:case _u:case Ui:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case pi:case el:case jn:return{byteLength:4,components:1};case bu:case Mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function mm(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function X0(r){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=r.createBuffer();r.bindBuffer(c,u),r.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(r.bindBuffer(l,a),d.length===0)r.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];r.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(r.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var Y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ox=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ax=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,gx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,xx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,vx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ox=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,zx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,qx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zx=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ev=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,iv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,av=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_v=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Iv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Lv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Nv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Dv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ey=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ty=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ny=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,oy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ay=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,cy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ly=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,dy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,py=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,my=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,vy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_y=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,by=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,My=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ty=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ay=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ft={alphahash_fragment:Y0,alphahash_pars_fragment:j0,alphamap_fragment:Z0,alphamap_pars_fragment:K0,alphatest_fragment:$0,alphatest_pars_fragment:J0,aomap_fragment:Q0,aomap_pars_fragment:ex,batching_pars_vertex:tx,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:sx,bsdfs:rx,iridescence_fragment:ox,bumpmap_pars_fragment:ax,clipping_planes_fragment:cx,clipping_planes_pars_fragment:lx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:ux,color_fragment:dx,color_pars_fragment:fx,color_pars_vertex:px,color_vertex:mx,common:gx,cube_uv_reflection_fragment:xx,defaultnormal_vertex:vx,displacementmap_pars_vertex:yx,displacementmap_vertex:_x,emissivemap_fragment:bx,emissivemap_pars_fragment:Mx,colorspace_fragment:Sx,colorspace_pars_fragment:wx,envmap_fragment:Tx,envmap_common_pars_fragment:Ax,envmap_pars_fragment:Ex,envmap_pars_vertex:Cx,envmap_physical_pars_fragment:zx,envmap_vertex:Rx,fog_vertex:Ix,fog_pars_vertex:Px,fog_fragment:Lx,fog_pars_fragment:Nx,gradientmap_pars_fragment:Fx,lightmap_pars_fragment:Dx,lights_lambert_fragment:Bx,lights_lambert_pars_fragment:Ux,lights_pars_begin:Ox,lights_toon_fragment:kx,lights_toon_pars_fragment:Vx,lights_phong_fragment:Gx,lights_phong_pars_fragment:Hx,lights_physical_fragment:Wx,lights_physical_pars_fragment:qx,lights_fragment_begin:Xx,lights_fragment_maps:Yx,lights_fragment_end:jx,lightprobes_pars_fragment:Zx,logdepthbuf_fragment:Kx,logdepthbuf_pars_fragment:$x,logdepthbuf_pars_vertex:Jx,logdepthbuf_vertex:Qx,map_fragment:ev,map_pars_fragment:tv,map_particle_fragment:nv,map_particle_pars_fragment:iv,metalnessmap_fragment:sv,metalnessmap_pars_fragment:rv,morphinstance_vertex:ov,morphcolor_vertex:av,morphnormal_vertex:cv,morphtarget_pars_vertex:lv,morphtarget_vertex:hv,normal_fragment_begin:uv,normal_fragment_maps:dv,normal_pars_fragment:fv,normal_pars_vertex:pv,normal_vertex:mv,normalmap_pars_fragment:gv,clearcoat_normal_fragment_begin:xv,clearcoat_normal_fragment_maps:vv,clearcoat_pars_fragment:yv,iridescence_pars_fragment:_v,opaque_fragment:bv,packing:Mv,premultiplied_alpha_fragment:Sv,project_vertex:wv,dithering_fragment:Tv,dithering_pars_fragment:Av,roughnessmap_fragment:Ev,roughnessmap_pars_fragment:Cv,shadowmap_pars_fragment:Rv,shadowmap_pars_vertex:Iv,shadowmap_vertex:Pv,shadowmask_pars_fragment:Lv,skinbase_vertex:Nv,skinning_pars_vertex:Fv,skinning_vertex:Dv,skinnormal_vertex:Bv,specularmap_fragment:Uv,specularmap_pars_fragment:Ov,tonemapping_fragment:zv,tonemapping_pars_fragment:kv,transmission_fragment:Vv,transmission_pars_fragment:Gv,uv_pars_fragment:Hv,uv_pars_vertex:Wv,uv_vertex:qv,worldpos_vertex:Xv,background_vert:Yv,background_frag:jv,backgroundCube_vert:Zv,backgroundCube_frag:Kv,cube_vert:$v,cube_frag:Jv,depth_vert:Qv,depth_frag:ey,distance_vert:ty,distance_frag:ny,equirect_vert:iy,equirect_frag:sy,linedashed_vert:ry,linedashed_frag:oy,meshbasic_vert:ay,meshbasic_frag:cy,meshlambert_vert:ly,meshlambert_frag:hy,meshmatcap_vert:uy,meshmatcap_frag:dy,meshnormal_vert:fy,meshnormal_frag:py,meshphong_vert:my,meshphong_frag:gy,meshphysical_vert:xy,meshphysical_frag:vy,meshtoon_vert:yy,meshtoon_frag:_y,points_vert:by,points_frag:My,shadow_vert:Sy,shadow_frag:wy,sprite_vert:Ty,sprite_frag:Ay},Pe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},zi={basic:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Rn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Rn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Rn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Rn([Pe.points,Pe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Rn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Rn([Pe.common,Pe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Rn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Rn([Pe.sprite,Pe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Rn([Pe.common,Pe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Rn([Pe.lights,Pe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};zi.physical={uniforms:Rn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var zl={r:0,b:0,g:0},Ey=new Ke,gm=new at;gm.set(-1,0,0,0,1,0,0,0,1);function Cy(r,e,t,n,i,s){let o=new ke(0),a=i===!0?0:1,c,l,h=null,d=0,u=null;function f(p){let y=p.isScene===!0?p.background:null;if(y&&y.isTexture){let b=p.backgroundBlurriness>0;y=e.get(y,b)}return y}function g(p){let y=!1,b=f(p);b===null?m(o,a):b&&b.isColor&&(m(b,1),y=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(p,y){let b=f(y);b&&(b.isCubeTexture||b.mapping===pa)?(l===void 0&&(l=new st(new $t(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:pr(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,w,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gm),l.material.toneMapped=pt.getTransfer(b.colorSpace)!==Lt,(h!==b||d!==b.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=r.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new st(new _n(2,2),new dn({name:"BackgroundMaterial",uniforms:pr(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=pt.getTransfer(b.colorSpace)!==Lt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=r.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function m(p,y){p.getRGB(zl,Ru(r)),t.buffers.color.setClear(zl.r,zl.g,zl.b,y,s)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(p,y=1){o.set(p),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(p){a=p,m(o,a)},render:g,addToRenderList:v,dispose:x}}function Ry(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,o=!1;function a(C,F,N,O,L){let D=!1,k=d(C,O,N,F);s!==k&&(s=k,l(s.object)),D=f(C,O,N,L),D&&g(C,O,N,L),L!==null&&e.update(L,r.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,b(C,F,N,O),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return r.createVertexArray()}function l(C){return r.bindVertexArray(C)}function h(C){return r.deleteVertexArray(C)}function d(C,F,N,O){let L=O.wireframe===!0,D=n[F.id];D===void 0&&(D={},n[F.id]=D);let k=C.isInstancedMesh===!0?C.id:0,X=D[k];X===void 0&&(X={},D[k]=X);let K=X[N.id];K===void 0&&(K={},X[N.id]=K);let se=K[L];return se===void 0&&(se=u(c()),K[L]=se),se}function u(C){let F=[],N=[],O=[];for(let L=0;L<t;L++)F[L]=0,N[L]=0,O[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:O,object:C,attributes:{},index:null}}function f(C,F,N,O){let L=s.attributes,D=F.attributes,k=0,X=N.getAttributes();for(let K in X)if(X[K].location>=0){let ae=L[K],te=D[K];if(te===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(te=C.instanceColor)),ae===void 0||ae.attribute!==te||te&&ae.data!==te.data)return!0;k++}return s.attributesNum!==k||s.index!==O}function g(C,F,N,O){let L={},D=F.attributes,k=0,X=N.getAttributes();for(let K in X)if(X[K].location>=0){let ae=D[K];ae===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor));let te={};te.attribute=ae,ae&&ae.data&&(te.data=ae.data),L[K]=te,k++}s.attributes=L,s.attributesNum=k,s.index=O}function v(){let C=s.newAttributes;for(let F=0,N=C.length;F<N;F++)C[F]=0}function m(C){x(C,0)}function x(C,F){let N=s.newAttributes,O=s.enabledAttributes,L=s.attributeDivisors;N[C]=1,O[C]===0&&(r.enableVertexAttribArray(C),O[C]=1),L[C]!==F&&(r.vertexAttribDivisor(C,F),L[C]=F)}function p(){let C=s.newAttributes,F=s.enabledAttributes;for(let N=0,O=F.length;N<O;N++)F[N]!==C[N]&&(r.disableVertexAttribArray(N),F[N]=0)}function y(C,F,N,O,L,D,k){k===!0?r.vertexAttribIPointer(C,F,N,L,D):r.vertexAttribPointer(C,F,N,O,L,D)}function b(C,F,N,O){v();let L=O.attributes,D=N.getAttributes(),k=F.defaultAttributeValues;for(let X in D){let K=D[X];if(K.location>=0){let se=L[X];if(se===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(se=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(se=C.instanceColor)),se!==void 0){let ae=se.normalized,te=se.itemSize,Le=e.get(se);if(Le===void 0)continue;let j=Le.buffer,re=Le.type,B=Le.bytesPerElement,J=re===r.INT||re===r.UNSIGNED_INT||se.gpuType===el;if(se.isInterleavedBufferAttribute){let ee=se.data,we=ee.stride,Ie=se.offset;if(ee.isInstancedInterleavedBuffer){for(let Be=0;Be<K.locationSize;Be++)x(K.location+Be,ee.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Be=0;Be<K.locationSize;Be++)m(K.location+Be);r.bindBuffer(r.ARRAY_BUFFER,j);for(let Be=0;Be<K.locationSize;Be++)y(K.location+Be,te/K.locationSize,re,ae,we*B,(Ie+te/K.locationSize*Be)*B,J)}else{if(se.isInstancedBufferAttribute){for(let ee=0;ee<K.locationSize;ee++)x(K.location+ee,se.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ee=0;ee<K.locationSize;ee++)m(K.location+ee);r.bindBuffer(r.ARRAY_BUFFER,j);for(let ee=0;ee<K.locationSize;ee++)y(K.location+ee,te/K.locationSize,re,ae,te*B,te/K.locationSize*ee*B,J)}}else if(k!==void 0){let ae=k[X];if(ae!==void 0)switch(ae.length){case 2:r.vertexAttrib2fv(K.location,ae);break;case 3:r.vertexAttrib3fv(K.location,ae);break;case 4:r.vertexAttrib4fv(K.location,ae);break;default:r.vertexAttrib1fv(K.location,ae)}}}}p()}function T(){S();for(let C in n){let F=n[C];for(let N in F){let O=F[N];for(let L in O){let D=O[L];for(let k in D)h(D[k].object),delete D[k];delete O[L]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let F=n[C.id];for(let N in F){let O=F[N];for(let L in O){let D=O[L];for(let k in D)h(D[k].object),delete D[k];delete O[L]}}delete n[C.id]}function I(C){for(let F in n){let N=n[F];for(let O in N){let L=N[O];if(L[C.id]===void 0)continue;let D=L[C.id];for(let k in D)h(D[k].object),delete D[k];delete L[C.id]}}}function _(C){for(let F in n){let N=n[F],O=C.isInstancedMesh===!0?C.id:0,L=N[O];if(L!==void 0){for(let D in L){let k=L[D];for(let X in k)h(k[X].object),delete k[X];delete L[D]}delete N[O],Object.keys(N).length===0&&delete n[F]}}}function S(){R(),o=!0,s!==i&&(s=i,l(s.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:S,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:p}}function Iy(r,e,t){let n;function i(c){n=c}function s(c,l){r.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(r.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Py(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(I){return!(I!==Zn&&n.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let _=I===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==kn&&n.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==jn&&!_)}function c(I){if(I==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(We("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),p=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),w=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:p,maxVaryings:y,maxFragmentUniforms:b,maxSamples:T,samples:w}}function Ly(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Ti,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,x=r.get(d);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{let p=s?0:n,y=p*4,b=x.clippingState||null;c.value=b,b=h(g,u,y,f);for(let T=0;T!==y;++T)b[T]=t[T];x.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=p}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let x=f+v*4,p=u.matrixWorldInverse;a.getNormalMatrix(p),(m===null||m.length<x)&&(m=new Float32Array(x));for(let y=0,b=f;y!==v;++y,b+=4)o.copy(d[y]).applyMatrix4(p,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Bs=4,Yp=[.125,.215,.35,.446,.526,.582],mr=20,Ny=256,Sa=new ei,jp=new ke,Nu=null,Fu=0,Du=0,Bu=!1,Fy=new V,Vl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=Fy}=s;Nu=this._renderer.getRenderTarget(),Fu=this._renderer.getActiveCubeFace(),Du=this._renderer.getActiveMipmapLevel(),Bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$p(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Nu,Fu,Du),this._renderer.xr.enabled=Bu,e.scissorTest=!1,ho(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nu=this._renderer.getRenderTarget(),Fu=this._renderer.getActiveCubeFace(),Du=this._renderer.getActiveMipmapLevel(),Bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Ui,format:Zn,colorSpace:Ln,depthBuffer:!1},i=Zp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zp(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Dy(s)),this._blurMaterial=Uy(s,e,t),this._ggxMaterial=By(s,e,t)}return i}_compileMaterial(e){let t=new st(new tn,e);this._renderer.compile(t,Sa)}_sceneToCubeUV(e,t,n,i,s){let c=new vn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(jp),d.toneMapping=di,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new st(new $t,new an({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,m=v.material,x=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,x=!0):(m.color.copy(jp),x=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):b===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));let T=this._cubeSize;ho(i,b*T,y>2?T:0,T,T),d.setRenderTarget(i),x&&d.render(v,c),d.render(e,c)}d.toneMapping=f,d.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ns||e.mapping===dr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$p()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kp());let s=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;ho(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Sa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-h*h),u=0+l*1.25,f=d*u,{_lodMax:g}=this,v=this._sizeLods[n],m=3*v*(n>g-Bs?n-g+Bs:0),x=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,ho(s,m,x,3*v,2*v),i.setRenderTarget(s),i.render(a,Sa),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=g-n,ho(e,m,x,3*v,2*v),i.setRenderTarget(e),i.render(a,Sa)}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Qe("blur direction must be either latitudinal or longitudinal!");let h=3,d=this._lodMeshes[i];d.material=l;let u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*mr-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):mr;m>mr&&We(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mr}`);let x=[],p=0;for(let I=0;I<mr;++I){let _=I/v,S=Math.exp(-_*_/2);x.push(S),I===0?p+=S:I<m&&(p+=2*S)}for(let I=0;I<x.length;I++)x[I]=x[I]/p;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=x,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;let b=this._sizeLods[i],T=3*b*(i>y-Bs?i-y+Bs:0),w=4*(this._cubeSize-b);ho(t,T,w,3*b,2*b),c.setRenderTarget(t),c.render(d,Sa)}};function Dy(r){let e=[],t=[],n=[],i=r,s=r-Bs+1+Yp.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>r-Bs?c=Yp[o-r+Bs-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,m=2,x=1,p=new Float32Array(v*g*f),y=new Float32Array(m*g*f),b=new Float32Array(x*g*f);for(let w=0;w<f;w++){let I=w%3*2/3-1,_=w>2?0:-1,S=[I,_,0,I+2/3,_,0,I+2/3,_+1,0,I,_,0,I+2/3,_+1,0,I,_+1,0];p.set(S,v*g*w),y.set(u,m*g*w);let R=[w,w,w,w,w,w];b.set(R,x*g*w)}let T=new tn;T.setAttribute("position",new jt(p,v)),T.setAttribute("uv",new jt(y,m)),T.setAttribute("faceIndex",new jt(b,x)),n.push(new st(T,null)),i>Bs&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Zp(r,e,t){let n=new Nn(r,e,t);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ho(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function By(r,e,t){return new dn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ny,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Wl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Uy(r,e,t){let n=new Float32Array(mr),i=new V(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Kp(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function $p(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Wl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Gl=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new na(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new $t(5,5,5),s=new dn({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Bi});s.uniforms.tEquirect.value=t;let o=new st(i,s),a=t.minFilter;return t.minFilter===fi&&(t.minFilter=en),new jc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}};function Oy(r){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===$c||f===Jc)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new Gl(g.height);return v.fromEquirectangularTexture(r,u),e.set(u,v),u.addEventListener("dispose",l),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u.mapping,g=f===$c||f===Jc,v=f===Ns||f===dr;if(g||v){let m=t.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Vl(r)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let p=u.image;return g&&p&&p.height>0||v&&p&&c(p)?(n===null&&(n=new Vl(r)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===$c?u.mapping=Ns:f===Jc&&(u.mapping=dr),u}function c(u){let f=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function zy(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ic("WebGLRenderer: "+n+" extension not supported."),i}}}function ky(r,e,t,n){let i={},s=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];let f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let f in u)e.update(u[f],r.ARRAY_BUFFER)}function l(d){let u=[],f=d.index,g=d.attributes.position,v=0;if(g===void 0)return;if(f!==null){let p=f.array;v=f.version;for(let y=0,b=p.length;y<b;y+=3){let T=p[y+0],w=p[y+1],I=p[y+2];u.push(T,w,w,I,I,T)}}else{let p=g.array;v=g.version;for(let y=0,b=p.length/3-1;y<b;y+=3){let T=y+0,w=y+1,I=y+2;u.push(T,w,w,I,I,T)}}let m=new(g.count>=65535?Ko:Zo)(u,1);m.version=v;let x=s.get(d);x&&e.remove(x),s.set(d,m)}function h(d){let u=s.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Vy(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,u){r.drawElements(n,u,s,d*o),t.update(u,n,1)}function l(d,u,f){f!==0&&(r.drawElementsInstanced(n,u,s,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];t.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Gy(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Hy(r,e,t){let n=new WeakMap,i=new Dt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let S=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],p=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let b=a.attributes.position.count*y,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*T*4*d),I=new Xo(w,b,T,d);I.type=jn,I.needsUpdate=!0;let _=y*4;for(let R=0;R<d;R++){let C=m[R],F=x[R],N=p[R],O=b*T*4*R;for(let L=0;L<C.count;L++){let D=L*_;f===!0&&(i.fromBufferAttribute(C,L),w[O+D+0]=i.x,w[O+D+1]=i.y,w[O+D+2]=i.z,w[O+D+3]=0),g===!0&&(i.fromBufferAttribute(F,L),w[O+D+4]=i.x,w[O+D+5]=i.y,w[O+D+6]=i.z,w[O+D+7]=0),v===!0&&(i.fromBufferAttribute(N,L),w[O+D+8]=i.x,w[O+D+9]=i.y,w[O+D+10]=i.z,w[O+D+11]=N.itemSize===4?i.w:1)}}u={count:d,texture:I,size:new lt(b,T)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Wy(r,e,t,n,i){let s=new WeakMap;function o(l){let h=i.render.frame,d=l.geometry,u=e.get(l,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var qy={[du]:"LINEAR_TONE_MAPPING",[fu]:"REINHARD_TONE_MAPPING",[pu]:"CINEON_TONE_MAPPING",[fa]:"ACES_FILMIC_TONE_MAPPING",[gu]:"AGX_TONE_MAPPING",[xu]:"NEUTRAL_TONE_MAPPING",[mu]:"CUSTOM_TONE_MAPPING"};function Xy(r,e,t,n,i){let s=new Nn(e,t,{type:r,depthBuffer:n,stencilBuffer:i,depthTexture:n?new rs(e,t):void 0}),o=new Nn(e,t,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),a=new tn;a.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let c=new Oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new st(a,c),h=new ei(-1,1,1,-1,0,1),d=null,u=null,f=!1,g,v=null,m=[],x=!1;this.setSize=function(p,y){s.setSize(p,y),o.setSize(p,y);for(let b=0;b<m.length;b++){let T=m[b];T.setSize&&T.setSize(p,y)}},this.setEffects=function(p){m=p,x=m.length>0&&m[0].isRenderPass===!0;let y=s.width,b=s.height;for(let T=0;T<m.length;T++){let w=m[T];w.setSize&&w.setSize(y,b)}},this.begin=function(p,y){if(f||p.toneMapping===di&&m.length===0)return!1;if(v=y,y!==null){let b=y.width,T=y.height;(s.width!==b||s.height!==T)&&this.setSize(b,T)}return x===!1&&p.setRenderTarget(s),g=p.toneMapping,p.toneMapping=di,!0},this.hasRenderPass=function(){return x},this.end=function(p,y){p.toneMapping=g,f=!0;let b=s,T=o;for(let w=0;w<m.length;w++){let I=m[w];if(I.enabled!==!1&&(I.render(p,T,b,y),I.needsSwap!==!1)){let _=b;b=T,T=_}}if(d!==p.outputColorSpace||u!==p.toneMapping){d=p.outputColorSpace,u=p.toneMapping,c.defines={},pt.getTransfer(d)===Lt&&(c.defines.SRGB_TRANSFER="");let w=qy[u];w&&(c.defines[w]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=b.texture,p.setRenderTarget(v),p.render(l,h),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),o.dispose(),a.dispose(),c.dispose()}}var xm=new hn,zu=new rs(1,1),vm=new Xo,ym=new Nc,_m=new na,Jp=[],Qp=[],em=new Float32Array(16),tm=new Float32Array(9),nm=new Float32Array(4);function fo(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Jp[i];if(s===void 0&&(s=new Float32Array(i),Jp[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function fn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function pn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ql(r,e){let t=Qp[e];t===void 0&&(t=new Int32Array(e),Qp[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Yy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function jy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;r.uniform2fv(this.addr,e),pn(t,e)}}function Zy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;r.uniform3fv(this.addr,e),pn(t,e)}}function Ky(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;r.uniform4fv(this.addr,e),pn(t,e)}}function $y(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;nm.set(n),r.uniformMatrix2fv(this.addr,!1,nm),pn(t,n)}}function Jy(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;tm.set(n),r.uniformMatrix3fv(this.addr,!1,tm),pn(t,n)}}function Qy(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;em.set(n),r.uniformMatrix4fv(this.addr,!1,em),pn(t,n)}}function e_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function t_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;r.uniform2iv(this.addr,e),pn(t,e)}}function n_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;r.uniform3iv(this.addr,e),pn(t,e)}}function i_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;r.uniform4iv(this.addr,e),pn(t,e)}}function s_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function r_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;r.uniform2uiv(this.addr,e),pn(t,e)}}function o_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;r.uniform3uiv(this.addr,e),pn(t,e)}}function a_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;r.uniform4uiv(this.addr,e),pn(t,e)}}function c_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(zu.compareFunction=t.isReversedDepthBuffer()?Ol:Ul,s=zu):s=xm,t.setTexture2D(e||s,i)}function l_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ym,i)}function h_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||_m,i)}function u_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||vm,i)}function d_(r){switch(r){case 5126:return Yy;case 35664:return jy;case 35665:return Zy;case 35666:return Ky;case 35674:return $y;case 35675:return Jy;case 35676:return Qy;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return o_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}function f_(r,e){r.uniform1fv(this.addr,e)}function p_(r,e){let t=fo(e,this.size,2);r.uniform2fv(this.addr,t)}function m_(r,e){let t=fo(e,this.size,3);r.uniform3fv(this.addr,t)}function g_(r,e){let t=fo(e,this.size,4);r.uniform4fv(this.addr,t)}function x_(r,e){let t=fo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function v_(r,e){let t=fo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function y_(r,e){let t=fo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function __(r,e){r.uniform1iv(this.addr,e)}function b_(r,e){r.uniform2iv(this.addr,e)}function M_(r,e){r.uniform3iv(this.addr,e)}function S_(r,e){r.uniform4iv(this.addr,e)}function w_(r,e){r.uniform1uiv(this.addr,e)}function T_(r,e){r.uniform2uiv(this.addr,e)}function A_(r,e){r.uniform3uiv(this.addr,e)}function E_(r,e){r.uniform4uiv(this.addr,e)}function C_(r,e,t){let n=this.cache,i=e.length,s=ql(t,i);fn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=zu:o=xm;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,s[a])}function R_(r,e,t){let n=this.cache,i=e.length,s=ql(t,i);fn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||ym,s[o])}function I_(r,e,t){let n=this.cache,i=e.length,s=ql(t,i);fn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||_m,s[o])}function P_(r,e,t){let n=this.cache,i=e.length,s=ql(t,i);fn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||vm,s[o])}function L_(r){switch(r){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return v_;case 35676:return y_;case 5124:case 35670:return __;case 35667:case 35671:return b_;case 35668:case 35672:return M_;case 35669:case 35673:return S_;case 5125:return w_;case 36294:return T_;case 36295:return A_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return P_}}var ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d_(t.type)}},Vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L_(t.type)}},Gu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Uu=/(\w+)(\])?(\[|\.)?/g;function im(r,e){r.seq.push(e),r.map[e.id]=e}function N_(r,e,t){let n=r.name,i=n.length;for(Uu.lastIndex=0;;){let s=Uu.exec(n),o=Uu.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){im(t,l===void 0?new ku(a,r,e):new Vu(a,r,e));break}else{let d=t.map[a];d===void 0&&(d=new Gu(a),im(t,d)),t=d}}}var uo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);N_(a,c,this)}let i=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function sm(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var F_=37297,D_=0;function B_(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var rm=new at;function U_(r){pt._getMatrix(rm,pt.workingColorSpace,r);let e=`mat3( ${rm.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(r)){case Wo:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function om(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+B_(r.getShaderSource(e),a)}else return s}function O_(r,e){let t=U_(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var z_={[du]:"Linear",[fu]:"Reinhard",[pu]:"Cineon",[fa]:"ACESFilmic",[gu]:"AgX",[xu]:"Neutral",[mu]:"Custom"};function k_(r,e){let t=z_[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kl=new V;function V_(){pt.getLuminanceCoefficients(kl);let r=kl.x.toFixed(4),e=kl.y.toFixed(4),t=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function H_(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function W_(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Ta(r){return r!==""}function am(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cm(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(r){return r.replace(q_,Y_)}var X_=new Map;function Y_(r,e){let t=ft[e];if(t===void 0){let n=X_.get(e);if(n!==void 0)t=ft[n],We('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hu(t)}var j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lm(r){return r.replace(j_,Z_)}function Z_(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function hm(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var K_={[hr]:"SHADOWMAP_TYPE_PCF",[ro]:"SHADOWMAP_TYPE_VSM"};function $_(r){return K_[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var J_={[Ns]:"ENVMAP_TYPE_CUBE",[dr]:"ENVMAP_TYPE_CUBE",[pa]:"ENVMAP_TYPE_CUBE_UV"};function Q_(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":J_[r.envMapMode]||"ENVMAP_TYPE_CUBE"}var eb={[dr]:"ENVMAP_MODE_REFRACTION"};function tb(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":eb[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nb={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[Ep]:"ENVMAP_BLENDING_MIX",[Cp]:"ENVMAP_BLENDING_ADD"};function ib(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":nb[r.combine]||"ENVMAP_BLENDING_NONE"}function sb(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function rb(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=$_(t),l=Q_(t),h=tb(t),d=ib(t),u=sb(t),f=G_(t),g=H_(s),v=i.createProgram(),m,x,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ta).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ta).join(`
`),x.length>0&&(x+=`
`)):(m=[hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),x=[hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?ft.tonemapping_pars_fragment:"",t.toneMapping!==di?k_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,O_("linearToOutputTexel",t.outputColorSpace),V_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),o=Hu(o),o=am(o,t),o=cm(o,t),a=Hu(a),a=am(a,t),a=cm(a,t),o=lm(o),a=lm(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",t.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=p+m+o,b=p+x+a,T=sm(i,i.VERTEX_SHADER,y),w=sm(i,i.FRAGMENT_SHADER,b);i.attachShader(v,T),i.attachShader(v,w),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function I(C){if(r.debug.checkShaderErrors){let F=i.getProgramInfoLog(v)||"",N=i.getShaderInfoLog(T)||"",O=i.getShaderInfoLog(w)||"",L=F.trim(),D=N.trim(),k=O.trim(),X=!0,K=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(X=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,T,w);else{let se=om(i,T,"vertex"),ae=om(i,w,"fragment");Qe("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+se+`
`+ae)}else L!==""?We("WebGLProgram: Program Info Log:",L):(D===""||k==="")&&(K=!1);K&&(C.diagnostics={runnable:X,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:k,prefix:x}})}i.deleteShader(T),i.deleteShader(w),_=new uo(i,v),S=W_(i,v)}let _;this.getUniforms=function(){return _===void 0&&I(this),_};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(v,F_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=w,this}var ob=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qu(e),t.set(e,n)),n}},qu=class{constructor(e){this.id=ob++,this.code=e,this.usedTimes=0}};function ab(r){return r===Ds||r===ya||r===_a}function cb(r,e,t,n,i,s){let o=new Yo,a=new Wu,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function v(_,S,R,C,F,N){let O=C.fog,L=F.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||D,k),K=X&&X.mapping===pa?X.image.height:null,se=f[_.type];_.precision!==null&&(u=n.getMaxPrecision(_.precision),u!==_.precision&&We("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let ae=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,te=ae!==void 0?ae.length:0,Le=0;L.morphAttributes.position!==void 0&&(Le=1),L.morphAttributes.normal!==void 0&&(Le=2),L.morphAttributes.color!==void 0&&(Le=3);let j,re,B,J;if(se){let $e=zi[se];j=$e.vertexShader,re=$e.fragmentShader}else j=_.vertexShader,re=_.fragmentShader,a.update(_),B=a.getVertexShaderID(_),J=a.getFragmentShaderID(_);let ee=r.getRenderTarget(),we=r.state.buffers.depth.getReversed(),Ie=F.isInstancedMesh===!0,Be=F.isBatchedMesh===!0,nt=!!_.map,ze=!!_.matcap,je=!!X,mt=!!_.aoMap,et=!!_.lightMap,me=!!_.bumpMap,_e=!!_.normalMap,ut=!!_.displacementMap,U=!!_.emissiveMap,ne=!!_.metalnessMap,ue=!!_.roughnessMap,ve=_.anisotropy>0,le=_.clearcoat>0,Te=_.dispersion>0,P=_.iridescence>0,M=_.sheen>0,q=_.transmission>0,oe=ve&&!!_.anisotropyMap,fe=le&&!!_.clearcoatMap,ye=le&&!!_.clearcoatNormalMap,be=le&&!!_.clearcoatRoughnessMap,ie=P&&!!_.iridescenceMap,ce=P&&!!_.iridescenceThicknessMap,Ce=M&&!!_.sheenColorMap,Ne=M&&!!_.sheenRoughnessMap,Me=!!_.specularMap,he=!!_.specularColorMap,Ze=!!_.specularIntensityMap,Je=q&&!!_.transmissionMap,dt=q&&!!_.thicknessMap,G=!!_.gradientMap,pe=!!_.alphaMap,Q=_.alphaTest>0,Re=!!_.alphaHash,ge=!!_.extensions,de=di;_.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(de=r.toneMapping);let Se={shaderID:se,shaderType:_.type,shaderName:_.name,vertexShader:j,fragmentShader:re,defines:_.defines,customVertexShaderID:B,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:Be,batchingColor:Be&&F._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&F.instanceColor!==null,instancingMorph:Ie&&F.morphTexture!==null,outputColorSpace:ee===null?r.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:nt,matcap:ze,envMap:je,envMapMode:je&&X.mapping,envMapCubeUVHeight:K,aoMap:mt,lightMap:et,bumpMap:me,normalMap:_e,displacementMap:ut,emissiveMap:U,normalMapObjectSpace:_e&&_.normalMapType===Lp,normalMapTangentSpace:_e&&_.normalMapType===Ma,packedNormalMap:_e&&_.normalMapType===Ma&&ab(_.normalMap.format),metalnessMap:ne,roughnessMap:ue,anisotropy:ve,anisotropyMap:oe,clearcoat:le,clearcoatMap:fe,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,dispersion:Te,iridescence:P,iridescenceMap:ie,iridescenceThicknessMap:ce,sheen:M,sheenColorMap:Ce,sheenRoughnessMap:Ne,specularMap:Me,specularColorMap:he,specularIntensityMap:Ze,transmission:q,transmissionMap:Je,thicknessMap:dt,gradientMap:G,opaque:_.transparent===!1&&_.blending===Qs&&_.alphaToCoverage===!1,alphaMap:pe,alphaTest:Q,alphaHash:Re,combine:_.combine,mapUv:nt&&g(_.map.channel),aoMapUv:mt&&g(_.aoMap.channel),lightMapUv:et&&g(_.lightMap.channel),bumpMapUv:me&&g(_.bumpMap.channel),normalMapUv:_e&&g(_.normalMap.channel),displacementMapUv:ut&&g(_.displacementMap.channel),emissiveMapUv:U&&g(_.emissiveMap.channel),metalnessMapUv:ne&&g(_.metalnessMap.channel),roughnessMapUv:ue&&g(_.roughnessMap.channel),anisotropyMapUv:oe&&g(_.anisotropyMap.channel),clearcoatMapUv:fe&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ye&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&g(_.sheenRoughnessMap.channel),specularMapUv:Me&&g(_.specularMap.channel),specularColorMapUv:he&&g(_.specularColorMap.channel),specularIntensityMapUv:Ze&&g(_.specularIntensityMap.channel),transmissionMapUv:Je&&g(_.transmissionMap.channel),thicknessMapUv:dt&&g(_.thicknessMap.channel),alphaMapUv:pe&&g(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(_e||ve),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(nt||pe),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&_e===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:F.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Le,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:de,decodeVideoTexture:nt&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===Lt,decodeVideoTextureEmissive:U&&_.emissiveMap.isVideoTexture===!0&&pt.getTransfer(_.emissiveMap.colorSpace)===Lt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===nn,flipSided:_.side===Dn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ge&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&_.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function m(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(x(S,_),p(S,_),S.push(r.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function x(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function p(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),_.push(o.mask)}function y(_){let S=f[_.type],R;if(S){let C=zi[S];R=Wp.clone(C.uniforms)}else R=_.uniforms;return R}function b(_,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new rb(r,S,_,i),l.push(R),h.set(S,R)),R}function T(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function I(){a.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:y,acquireProgram:b,releaseProgram:T,releaseShaderCache:w,programs:l,dispose:I}}function lb(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function hb(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function um(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function dm(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,v,m,x){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:x},r[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=g,p.materialVariant=o(u),p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=m,p.group=x),e++,p}function c(u,f,g,v,m,x){let p=a(u,f,g,v,m,x);g.transmission>0?n.push(p):g.transparent===!0?i.push(p):t.push(p)}function l(u,f,g,v,m,x){let p=a(u,f,g,v,m,x);g.transmission>0?n.unshift(p):g.transparent===!0?i.unshift(p):t.unshift(p)}function h(u,f){t.length>1&&t.sort(u||hb),n.length>1&&n.sort(f||um),i.length>1&&i.sort(f||um)}function d(){for(let u=e,f=r.length;u<f;u++){let g=r[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:d,sort:h}}function ub(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new dm,r.set(n,[o])):i>=s.length?(o=new dm,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function db(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new ke};break;case"SpotLight":t={position:new V,direction:new V,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new V,halfWidth:new V,halfHeight:new V};break}return r[e.id]=t,t}}}function fb(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var pb=0;function mb(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function gb(r){let e=new db,t=fb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let i=new V,s=new Ke,o=new Ke;function a(l){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,x=0,p=0,y=0,b=0,T=0,w=0,I=0;l.sort(mb);for(let S=0,R=l.length;S<R;S++){let C=l[S],F=C.color,N=C.intensity,O=C.distance,L=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ds?L=C.shadow.map.texture:L=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=F.r*N,d+=F.g*N,u+=F.b*N;else if(C.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(C.sh.coefficients[D],N);I++}else if(C.isDirectionalLight){let D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,X=t.get(C);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=L,n.directionalShadowMatrix[f]=C.shadow.matrix,p++}n.directional[f]=D,f++}else if(C.isSpotLight){let D=e.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(F).multiplyScalar(N),D.distance=O,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[v]=D;let k=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,k.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[v]=k.matrix,C.castShadow){let X=t.get(C);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=L,b++}v++}else if(C.isRectAreaLight){let D=e.get(C);D.color.copy(F).multiplyScalar(N),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=D,m++}else if(C.isPointLight){let D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let k=C.shadow,X=t.get(C);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,X.shadowCameraNear=k.camera.near,X.shadowCameraFar=k.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=D,g++}else if(C.isHemisphereLight){let D=e.get(C);D.skyColor.copy(C.color).multiplyScalar(N),D.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[x]=D,x++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let _=n.hash;(_.directionalLength!==f||_.pointLength!==g||_.spotLength!==v||_.rectAreaLength!==m||_.hemiLength!==x||_.numDirectionalShadows!==p||_.numPointShadows!==y||_.numSpotShadows!==b||_.numSpotMaps!==T||_.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=x,n.directionalShadow.length=p,n.directionalShadowMap.length=p,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=p,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=I,_.directionalLength=f,_.pointLength=g,_.spotLength=v,_.rectAreaLength=m,_.hemiLength=x,_.numDirectionalShadows=p,_.numPointShadows=y,_.numSpotShadows=b,_.numSpotMaps=T,_.numLightProbes=I,n.version=pb++)}function c(l,h){let d=0,u=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let x=0,p=l.length;x<p;x++){let y=l[x];if(y.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),d++}else if(y.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let b=n.hemi[v];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function fm(r){let e=new gb(r),t=[],n=[],i=[];function s(u){d.camera=u,t.length=0,n.length=0,i.length=0}function o(u){t.push(u)}function a(u){n.push(u)}function c(u){i.push(u)}function l(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function xb(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new fm(r),e.set(i,[a])):s>=o.length?(a=new fm(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_b=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],bb=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],pm=new Ke,wa=new V,Ou=new V;function Mb(r,e,t){let n=new to,i=new lt,s=new lt,o=new Dt,a=new zc,c=new kc,l={},h=t.maxTextureSize,d={[ui]:Dn,[Dn]:ui,[nn]:nn},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:vb,fragmentShader:yb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new st(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let x=this.type;this.render=function(w,I,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===cp&&(We("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=hr);let S=r.getRenderTarget(),R=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Bi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=x!==this.type;N&&I.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(L=>L.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,L=w.length;O<L;O++){let D=w[O],k=D.shadow;if(k===void 0){We("WebGLShadowMap:",D,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let X=k.getFrameExtents();i.multiply(X),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/X.x),i.x=s.x*X.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/X.y),i.y=s.y*X.y,k.mapSize.y=s.y));let K=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=K,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ro){if(D.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Nn(i.x,i.y,{format:Ds,type:Ui,minFilter:en,magFilter:en,generateMipmaps:!1}),k.map.texture.name=D.name+".shadowMap",k.map.depthTexture=new rs(i.x,i.y,jn),k.map.depthTexture.name=D.name+".shadowMapDepth",k.map.depthTexture.format=Ei,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Qt,k.map.depthTexture.magFilter=Qt}else D.isPointLight?(k.map=new Gl(i.x),k.map.depthTexture=new Bc(i.x,pi)):(k.map=new Nn(i.x,i.y),k.map.depthTexture=new rs(i.x,i.y,pi)),k.map.depthTexture.name=D.name+".shadowMap",k.map.depthTexture.format=Ei,this.type===hr?(k.map.depthTexture.compareFunction=K?Ol:Ul,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Qt,k.map.depthTexture.magFilter=Qt);k.camera.updateProjectionMatrix()}let se=k.map.isWebGLCubeRenderTarget?6:1;for(let ae=0;ae<se;ae++){if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,ae),r.clear();else{ae===0&&(r.setRenderTarget(k.map),r.clear());let te=k.getViewport(ae);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),F.viewport(o)}if(D.isPointLight){let te=k.camera,Le=k.matrix,j=D.distance||te.far;j!==te.far&&(te.far=j,te.updateProjectionMatrix()),wa.setFromMatrixPosition(D.matrixWorld),te.position.copy(wa),Ou.copy(te.position),Ou.add(_b[ae]),te.up.copy(bb[ae]),te.lookAt(Ou),te.updateMatrixWorld(),Le.makeTranslation(-wa.x,-wa.y,-wa.z),pm.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),k._frustum.setFromProjectionMatrix(pm,te.coordinateSystem,te.reversedDepth)}else k.updateMatrices(D);n=k.getFrustum(),b(I,_,k.camera,D,this.type)}k.isPointLightShadow!==!0&&this.type===ro&&p(k,_),k.needsUpdate=!1}x=this.type,m.needsUpdate=!1,r.setRenderTarget(S,R,C)};function p(w,I){let _=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Nn(i.x,i.y,{format:Ds,type:Ui})),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(I,null,_,u,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(I,null,_,f,v,null)}function y(w,I,_,S){let R=null,C=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)R=C;else if(R=_.isPointLight===!0?c:a,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let F=R.uuid,N=I.uuid,O=l[F];O===void 0&&(O={},l[F]=O);let L=O[N];L===void 0&&(L=R.clone(),O[N]=L,I.addEventListener("dispose",T)),R=L}if(R.visible=I.visible,R.wireframe=I.wireframe,S===ro?R.side=I.shadowSide!==null?I.shadowSide:I.side:R.side=I.shadowSide!==null?I.shadowSide:d[I.side],R.alphaMap=I.alphaMap,R.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,R.map=I.map,R.clipShadows=I.clipShadows,R.clippingPlanes=I.clippingPlanes,R.clipIntersection=I.clipIntersection,R.displacementMap=I.displacementMap,R.displacementScale=I.displacementScale,R.displacementBias=I.displacementBias,R.wireframeLinewidth=I.wireframeLinewidth,R.linewidth=I.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=r.properties.get(R);F.light=_}return R}function b(w,I,_,S,R){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===ro)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let N=e.update(w),O=w.material;if(Array.isArray(O)){let L=N.groups;for(let D=0,k=L.length;D<k;D++){let X=L[D],K=O[X.materialIndex];if(K&&K.visible){let se=y(w,K,S,R);w.onBeforeShadow(r,w,I,_,N,se,X),r.renderBufferDirect(_,null,N,se,w,X),w.onAfterShadow(r,w,I,_,N,se,X)}}}else if(O.visible){let L=y(w,O,S,R);w.onBeforeShadow(r,w,I,_,N,L,null),r.renderBufferDirect(_,null,N,L,w,null),w.onAfterShadow(r,w,I,_,N,L,null)}}let F=w.children;for(let N=0,O=F.length;N<O;N++)b(F[N],I,_,S,R)}function T(w){w.target.removeEventListener("dispose",T);for(let _ in l){let S=l[_],R=w.target.uuid;R in S&&(S[R].dispose(),delete S[R])}}}function Sb(r,e){function t(){let G=!1,pe=new Dt,Q=null,Re=new Dt(0,0,0,0);return{setMask:function(ge){Q!==ge&&!G&&(r.colorMask(ge,ge,ge,ge),Q=ge)},setLocked:function(ge){G=ge},setClear:function(ge,de,Se,$e,St){St===!0&&(ge*=$e,de*=$e,Se*=$e),pe.set(ge,de,Se,$e),Re.equals(pe)===!1&&(r.clearColor(ge,de,Se,$e),Re.copy(pe))},reset:function(){G=!1,Q=null,Re.set(-1,0,0,0)}}}function n(){let G=!1,pe=!1,Q=null,Re=null,ge=null;return{setReversed:function(de){if(pe!==de){let Se=e.get("EXT_clip_control");de?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),pe=de;let $e=ge;ge=null,this.setClear($e)}},getReversed:function(){return pe},setTest:function(de){de?ee(r.DEPTH_TEST):we(r.DEPTH_TEST)},setMask:function(de){Q!==de&&!G&&(r.depthMask(de),Q=de)},setFunc:function(de){if(pe&&(de=Gp[de]),Re!==de){switch(de){case Sc:r.depthFunc(r.NEVER);break;case wc:r.depthFunc(r.ALWAYS);break;case Tc:r.depthFunc(r.LESS);break;case er:r.depthFunc(r.LEQUAL);break;case Ac:r.depthFunc(r.EQUAL);break;case Ec:r.depthFunc(r.GEQUAL);break;case Wr:r.depthFunc(r.GREATER);break;case Cc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Re=de}},setLocked:function(de){G=de},setClear:function(de){ge!==de&&(ge=de,pe&&(de=1-de),r.clearDepth(de))},reset:function(){G=!1,Q=null,Re=null,ge=null,pe=!1}}}function i(){let G=!1,pe=null,Q=null,Re=null,ge=null,de=null,Se=null,$e=null,St=null;return{setTest:function(xt){G||(xt?ee(r.STENCIL_TEST):we(r.STENCIL_TEST))},setMask:function(xt){pe!==xt&&!G&&(r.stencilMask(xt),pe=xt)},setFunc:function(xt,Bt,zt){(Q!==xt||Re!==Bt||ge!==zt)&&(r.stencilFunc(xt,Bt,zt),Q=xt,Re=Bt,ge=zt)},setOp:function(xt,Bt,zt){(de!==xt||Se!==Bt||$e!==zt)&&(r.stencilOp(xt,Bt,zt),de=xt,Se=Bt,$e=zt)},setLocked:function(xt){G=xt},setClear:function(xt){St!==xt&&(r.clearStencil(xt),St=xt)},reset:function(){G=!1,pe=null,Q=null,Re=null,ge=null,de=null,Se=null,$e=null,St=null}}}let s=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],v=null,m=!1,x=null,p=null,y=null,b=null,T=null,w=null,I=null,_=new ke(0,0,0),S=0,R=!1,C=null,F=null,N=null,O=null,L=null,D=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=X>=1):K.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=X>=2);let se=null,ae={},te=r.getParameter(r.SCISSOR_BOX),Le=r.getParameter(r.VIEWPORT),j=new Dt().fromArray(te),re=new Dt().fromArray(Le);function B(G,pe,Q,Re){let ge=new Uint8Array(4),de=r.createTexture();r.bindTexture(G,de),r.texParameteri(G,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(G,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Se=0;Se<Q;Se++)G===r.TEXTURE_3D||G===r.TEXTURE_2D_ARRAY?r.texImage3D(pe,0,r.RGBA,1,1,Re,0,r.RGBA,r.UNSIGNED_BYTE,ge):r.texImage2D(pe+Se,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ge);return de}let J={};J[r.TEXTURE_2D]=B(r.TEXTURE_2D,r.TEXTURE_2D,1),J[r.TEXTURE_CUBE_MAP]=B(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[r.TEXTURE_2D_ARRAY]=B(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),J[r.TEXTURE_3D]=B(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(r.DEPTH_TEST),o.setFunc(er),me(!1),_e(lu),ee(r.CULL_FACE),mt(Bi);function ee(G){h[G]!==!0&&(r.enable(G),h[G]=!0)}function we(G){h[G]!==!1&&(r.disable(G),h[G]=!1)}function Ie(G,pe){return u[G]!==pe?(r.bindFramebuffer(G,pe),u[G]=pe,G===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=pe),G===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=pe),!0):!1}function Be(G,pe){let Q=g,Re=!1;if(G){Q=f.get(pe),Q===void 0&&(Q=[],f.set(pe,Q));let ge=G.textures;if(Q.length!==ge.length||Q[0]!==r.COLOR_ATTACHMENT0){for(let de=0,Se=ge.length;de<Se;de++)Q[de]=r.COLOR_ATTACHMENT0+de;Q.length=ge.length,Re=!0}}else Q[0]!==r.BACK&&(Q[0]=r.BACK,Re=!0);Re&&r.drawBuffers(Q)}function nt(G){return v!==G?(r.useProgram(G),v=G,!0):!1}let ze={[Is]:r.FUNC_ADD,[hp]:r.FUNC_SUBTRACT,[up]:r.FUNC_REVERSE_SUBTRACT};ze[dp]=r.MIN,ze[fp]=r.MAX;let je={[pp]:r.ZERO,[mp]:r.ONE,[gp]:r.SRC_COLOR,[bc]:r.SRC_ALPHA,[Mp]:r.SRC_ALPHA_SATURATE,[_p]:r.DST_COLOR,[vp]:r.DST_ALPHA,[xp]:r.ONE_MINUS_SRC_COLOR,[Mc]:r.ONE_MINUS_SRC_ALPHA,[bp]:r.ONE_MINUS_DST_COLOR,[yp]:r.ONE_MINUS_DST_ALPHA,[Sp]:r.CONSTANT_COLOR,[wp]:r.ONE_MINUS_CONSTANT_COLOR,[Tp]:r.CONSTANT_ALPHA,[Ap]:r.ONE_MINUS_CONSTANT_ALPHA};function mt(G,pe,Q,Re,ge,de,Se,$e,St,xt){if(G===Bi){m===!0&&(we(r.BLEND),m=!1);return}if(m===!1&&(ee(r.BLEND),m=!0),G!==lp){if(G!==x||xt!==R){if((p!==Is||T!==Is)&&(r.blendEquation(r.FUNC_ADD),p=Is,T=Is),xt)switch(G){case Qs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ur:r.blendFunc(r.ONE,r.ONE);break;case hu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case uu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Qe("WebGLState: Invalid blending: ",G);break}else switch(G){case Qs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ur:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case hu:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uu:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",G);break}y=null,b=null,w=null,I=null,_.set(0,0,0),S=0,x=G,R=xt}return}ge=ge||pe,de=de||Q,Se=Se||Re,(pe!==p||ge!==T)&&(r.blendEquationSeparate(ze[pe],ze[ge]),p=pe,T=ge),(Q!==y||Re!==b||de!==w||Se!==I)&&(r.blendFuncSeparate(je[Q],je[Re],je[de],je[Se]),y=Q,b=Re,w=de,I=Se),($e.equals(_)===!1||St!==S)&&(r.blendColor($e.r,$e.g,$e.b,St),_.copy($e),S=St),x=G,R=!1}function et(G,pe){G.side===nn?we(r.CULL_FACE):ee(r.CULL_FACE);let Q=G.side===Dn;pe&&(Q=!Q),me(Q),G.blending===Qs&&G.transparent===!1?mt(Bi):mt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);let Re=G.stencilWrite;a.setTest(Re),Re&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),U(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ee(r.SAMPLE_ALPHA_TO_COVERAGE):we(r.SAMPLE_ALPHA_TO_COVERAGE)}function me(G){C!==G&&(G?r.frontFace(r.CW):r.frontFace(r.CCW),C=G)}function _e(G){G!==op?(ee(r.CULL_FACE),G!==F&&(G===lu?r.cullFace(r.BACK):G===ap?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):we(r.CULL_FACE),F=G}function ut(G){G!==N&&(k&&r.lineWidth(G),N=G)}function U(G,pe,Q){G?(ee(r.POLYGON_OFFSET_FILL),(O!==pe||L!==Q)&&(O=pe,L=Q,o.getReversed()&&(pe=-pe),r.polygonOffset(pe,Q))):we(r.POLYGON_OFFSET_FILL)}function ne(G){G?ee(r.SCISSOR_TEST):we(r.SCISSOR_TEST)}function ue(G){G===void 0&&(G=r.TEXTURE0+D-1),se!==G&&(r.activeTexture(G),se=G)}function ve(G,pe,Q){Q===void 0&&(se===null?Q=r.TEXTURE0+D-1:Q=se);let Re=ae[Q];Re===void 0&&(Re={type:void 0,texture:void 0},ae[Q]=Re),(Re.type!==G||Re.texture!==pe)&&(se!==Q&&(r.activeTexture(Q),se=Q),r.bindTexture(G,pe||J[G]),Re.type=G,Re.texture=pe)}function le(){let G=ae[se];G!==void 0&&G.type!==void 0&&(r.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Te(){try{r.compressedTexImage2D(...arguments)}catch(G){Qe("WebGLState:",G)}}function P(){try{r.compressedTexImage3D(...arguments)}catch(G){Qe("WebGLState:",G)}}function M(){try{r.texSubImage2D(...arguments)}catch(G){Qe("WebGLState:",G)}}function q(){try{r.texSubImage3D(...arguments)}catch(G){Qe("WebGLState:",G)}}function oe(){try{r.compressedTexSubImage2D(...arguments)}catch(G){Qe("WebGLState:",G)}}function fe(){try{r.compressedTexSubImage3D(...arguments)}catch(G){Qe("WebGLState:",G)}}function ye(){try{r.texStorage2D(...arguments)}catch(G){Qe("WebGLState:",G)}}function be(){try{r.texStorage3D(...arguments)}catch(G){Qe("WebGLState:",G)}}function ie(){try{r.texImage2D(...arguments)}catch(G){Qe("WebGLState:",G)}}function ce(){try{r.texImage3D(...arguments)}catch(G){Qe("WebGLState:",G)}}function Ce(G){return d[G]!==void 0?d[G]:r.getParameter(G)}function Ne(G,pe){d[G]!==pe&&(r.pixelStorei(G,pe),d[G]=pe)}function Me(G){j.equals(G)===!1&&(r.scissor(G.x,G.y,G.z,G.w),j.copy(G))}function he(G){re.equals(G)===!1&&(r.viewport(G.x,G.y,G.z,G.w),re.copy(G))}function Ze(G,pe){let Q=l.get(pe);Q===void 0&&(Q=new WeakMap,l.set(pe,Q));let Re=Q.get(G);Re===void 0&&(Re=r.getUniformBlockIndex(pe,G.name),Q.set(G,Re))}function Je(G,pe){let Re=l.get(pe).get(G);c.get(pe)!==Re&&(r.uniformBlockBinding(pe,Re,G.__bindingPointIndex),c.set(pe,Re))}function dt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},se=null,ae={},u={},f=new WeakMap,g=[],v=null,m=!1,x=null,p=null,y=null,b=null,T=null,w=null,I=null,_=new ke(0,0,0),S=0,R=!1,C=null,F=null,N=null,O=null,L=null,j.set(0,0,r.canvas.width,r.canvas.height),re.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ee,disable:we,bindFramebuffer:Ie,drawBuffers:Be,useProgram:nt,setBlending:mt,setMaterial:et,setFlipSided:me,setCullFace:_e,setLineWidth:ut,setPolygonOffset:U,setScissorTest:ne,activeTexture:ue,bindTexture:ve,unbindTexture:le,compressedTexImage2D:Te,compressedTexImage3D:P,texImage2D:ie,texImage3D:ce,pixelStorei:Ne,getParameter:Ce,updateUBOMapping:Ze,uniformBlockBinding:Je,texStorage2D:ye,texStorage3D:be,texSubImage2D:M,texSubImage3D:q,compressedTexSubImage2D:oe,compressedTexSubImage3D:fe,scissor:Me,viewport:he,reset:dt}}function wb(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,M){return g?new OffscreenCanvas(P,M):Yr("canvas")}function m(P,M,q){let oe=1,fe=Te(P);if((fe.width>q||fe.height>q)&&(oe=q/Math.max(fe.width,fe.height)),oe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ye=Math.floor(oe*fe.width),be=Math.floor(oe*fe.height);u===void 0&&(u=v(ye,be));let ie=M?v(ye,be):u;return ie.width=ye,ie.height=be,ie.getContext("2d").drawImage(P,0,0,ye,be),We("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+ye+"x"+be+")."),ie}else return"data"in P&&We("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),P;return P}function x(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(P,M,q,oe,fe,ye=!1){if(P!==null){if(r[P]!==void 0)return r[P];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let be;oe&&(be=e.get("EXT_texture_norm16"),be||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=M;if(M===r.RED&&(q===r.FLOAT&&(ie=r.R32F),q===r.HALF_FLOAT&&(ie=r.R16F),q===r.UNSIGNED_BYTE&&(ie=r.R8),q===r.UNSIGNED_SHORT&&be&&(ie=be.R16_EXT),q===r.SHORT&&be&&(ie=be.R16_SNORM_EXT)),M===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(ie=r.R8UI),q===r.UNSIGNED_SHORT&&(ie=r.R16UI),q===r.UNSIGNED_INT&&(ie=r.R32UI),q===r.BYTE&&(ie=r.R8I),q===r.SHORT&&(ie=r.R16I),q===r.INT&&(ie=r.R32I)),M===r.RG&&(q===r.FLOAT&&(ie=r.RG32F),q===r.HALF_FLOAT&&(ie=r.RG16F),q===r.UNSIGNED_BYTE&&(ie=r.RG8),q===r.UNSIGNED_SHORT&&be&&(ie=be.RG16_EXT),q===r.SHORT&&be&&(ie=be.RG16_SNORM_EXT)),M===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(ie=r.RG8UI),q===r.UNSIGNED_SHORT&&(ie=r.RG16UI),q===r.UNSIGNED_INT&&(ie=r.RG32UI),q===r.BYTE&&(ie=r.RG8I),q===r.SHORT&&(ie=r.RG16I),q===r.INT&&(ie=r.RG32I)),M===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(ie=r.RGB8UI),q===r.UNSIGNED_SHORT&&(ie=r.RGB16UI),q===r.UNSIGNED_INT&&(ie=r.RGB32UI),q===r.BYTE&&(ie=r.RGB8I),q===r.SHORT&&(ie=r.RGB16I),q===r.INT&&(ie=r.RGB32I)),M===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(ie=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(ie=r.RGBA16UI),q===r.UNSIGNED_INT&&(ie=r.RGBA32UI),q===r.BYTE&&(ie=r.RGBA8I),q===r.SHORT&&(ie=r.RGBA16I),q===r.INT&&(ie=r.RGBA32I)),M===r.RGB&&(q===r.UNSIGNED_SHORT&&be&&(ie=be.RGB16_EXT),q===r.SHORT&&be&&(ie=be.RGB16_SNORM_EXT),q===r.UNSIGNED_INT_5_9_9_9_REV&&(ie=r.RGB9_E5),q===r.UNSIGNED_INT_10F_11F_11F_REV&&(ie=r.R11F_G11F_B10F)),M===r.RGBA){let ce=ye?Wo:pt.getTransfer(fe);q===r.FLOAT&&(ie=r.RGBA32F),q===r.HALF_FLOAT&&(ie=r.RGBA16F),q===r.UNSIGNED_BYTE&&(ie=ce===Lt?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT&&be&&(ie=be.RGBA16_EXT),q===r.SHORT&&be&&(ie=be.RGBA16_SNORM_EXT),q===r.UNSIGNED_SHORT_4_4_4_4&&(ie=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(ie=r.RGB5_A1)}return(ie===r.R16F||ie===r.R32F||ie===r.RG16F||ie===r.RG32F||ie===r.RGBA16F||ie===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function T(P,M){let q;return P?M===null||M===pi||M===co?q=r.DEPTH24_STENCIL8:M===jn?q=r.DEPTH32F_STENCIL8:M===ao&&(q=r.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===pi||M===co?q=r.DEPTH_COMPONENT24:M===jn?q=r.DEPTH_COMPONENT32F:M===ao&&(q=r.DEPTH_COMPONENT16),q}function w(P,M){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qt&&P.minFilter!==en?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function I(P){let M=P.target;M.removeEventListener("dispose",I),S(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&d.delete(M)}function _(P){let M=P.target;M.removeEventListener("dispose",_),C(M)}function S(P){let M=n.get(P);if(M.__webglInit===void 0)return;let q=P.source,oe=f.get(q);if(oe){let fe=oe[M.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&R(P),Object.keys(oe).length===0&&f.delete(q)}n.remove(P)}function R(P){let M=n.get(P);r.deleteTexture(M.__webglTexture);let q=P.source,oe=f.get(q);delete oe[M.__cacheKey],o.memory.textures--}function C(P){let M=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(M.__webglFramebuffer[oe]))for(let fe=0;fe<M.__webglFramebuffer[oe].length;fe++)r.deleteFramebuffer(M.__webglFramebuffer[oe][fe]);else r.deleteFramebuffer(M.__webglFramebuffer[oe]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[oe])}else{if(Array.isArray(M.__webglFramebuffer))for(let oe=0;oe<M.__webglFramebuffer.length;oe++)r.deleteFramebuffer(M.__webglFramebuffer[oe]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let oe=0;oe<M.__webglColorRenderbuffer.length;oe++)M.__webglColorRenderbuffer[oe]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[oe]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let q=P.textures;for(let oe=0,fe=q.length;oe<fe;oe++){let ye=n.get(q[oe]);ye.__webglTexture&&(r.deleteTexture(ye.__webglTexture),o.memory.textures--),n.remove(q[oe])}n.remove(P)}let F=0;function N(){F=0}function O(){return F}function L(P){F=P}function D(){let P=F;return P>=i.maxTextures&&We("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),F+=1,P}function k(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function X(P,M){let q=n.get(P);if(P.isVideoTexture&&ve(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let oe=P.image;if(oe===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{we(q,P,M);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+M)}function K(P,M){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){we(q,P,M);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+M)}function se(P,M){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){we(q,P,M);return}t.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+M)}function ae(P,M){let q=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&q.__version!==P.version){Ie(q,P,M);return}t.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+M)}let te={[Ps]:r.REPEAT,[Qn]:r.CLAMP_TO_EDGE,[qr]:r.MIRRORED_REPEAT},Le={[Qt]:r.NEAREST,[Qc]:r.NEAREST_MIPMAP_NEAREST,[fr]:r.NEAREST_MIPMAP_LINEAR,[en]:r.LINEAR,[oo]:r.LINEAR_MIPMAP_NEAREST,[fi]:r.LINEAR_MIPMAP_LINEAR},j={[Np]:r.NEVER,[Op]:r.ALWAYS,[Fp]:r.LESS,[Ul]:r.LEQUAL,[Dp]:r.EQUAL,[Ol]:r.GEQUAL,[Bp]:r.GREATER,[Up]:r.NOTEQUAL};function re(P,M){if(M.type===jn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===en||M.magFilter===oo||M.magFilter===fr||M.magFilter===fi||M.minFilter===en||M.minFilter===oo||M.minFilter===fr||M.minFilter===fi)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,te[M.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,te[M.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,te[M.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,Le[M.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,Le[M.minFilter]),M.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,j[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qt||M.minFilter!==fr&&M.minFilter!==fi||M.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function B(P,M){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",I));let oe=M.source,fe=f.get(oe);fe===void 0&&(fe={},f.set(oe,fe));let ye=k(M);if(ye!==P.__cacheKey){fe[ye]===void 0&&(fe[ye]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,q=!0),fe[ye].usedTimes++;let be=fe[P.__cacheKey];be!==void 0&&(fe[P.__cacheKey].usedTimes--,be.usedTimes===0&&R(M)),P.__cacheKey=ye,P.__webglTexture=fe[ye].texture}return q}function J(P,M,q){return Math.floor(Math.floor(P/q)/M)}function ee(P,M,q,oe){let ye=P.updateRanges;if(ye.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,M.width,M.height,q,oe,M.data);else{ye.sort((Ne,Me)=>Ne.start-Me.start);let be=0;for(let Ne=1;Ne<ye.length;Ne++){let Me=ye[be],he=ye[Ne],Ze=Me.start+Me.count,Je=J(he.start,M.width,4),dt=J(Me.start,M.width,4);he.start<=Ze+1&&Je===dt&&J(he.start+he.count-1,M.width,4)===Je?Me.count=Math.max(Me.count,he.start+he.count-Me.start):(++be,ye[be]=he)}ye.length=be+1;let ie=t.getParameter(r.UNPACK_ROW_LENGTH),ce=t.getParameter(r.UNPACK_SKIP_PIXELS),Ce=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,M.width);for(let Ne=0,Me=ye.length;Ne<Me;Ne++){let he=ye[Ne],Ze=Math.floor(he.start/4),Je=Math.ceil(he.count/4),dt=Ze%M.width,G=Math.floor(Ze/M.width),pe=Je,Q=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,dt),t.pixelStorei(r.UNPACK_SKIP_ROWS,G),t.texSubImage2D(r.TEXTURE_2D,0,dt,G,pe,Q,q,oe,M.data)}P.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,ie),t.pixelStorei(r.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(r.UNPACK_SKIP_ROWS,Ce)}}function we(P,M,q){let oe=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(oe=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(oe=r.TEXTURE_3D);let fe=B(P,M),ye=M.source;t.bindTexture(oe,P.__webglTexture,r.TEXTURE0+q);let be=n.get(ye);if(ye.version!==be.__version||fe===!0){if(t.activeTexture(r.TEXTURE0+q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Q=pt.getPrimaries(pt.workingColorSpace),Re=M.colorSpace===us?null:pt.getPrimaries(M.colorSpace),ge=M.colorSpace===us||Q===Re?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment);let ce=m(M.image,!1,i.maxTextureSize);ce=le(M,ce);let Ce=s.convert(M.format,M.colorSpace),Ne=s.convert(M.type),Me=b(M.internalFormat,Ce,Ne,M.normalized,M.colorSpace,M.isVideoTexture);re(oe,M);let he,Ze=M.mipmaps,Je=M.isVideoTexture!==!0,dt=be.__version===void 0||fe===!0,G=ye.dataReady,pe=w(M,ce);if(M.isDepthTexture)Me=T(M.format===Fs,M.type),dt&&(Je?t.texStorage2D(r.TEXTURE_2D,1,Me,ce.width,ce.height):t.texImage2D(r.TEXTURE_2D,0,Me,ce.width,ce.height,0,Ce,Ne,null));else if(M.isDataTexture)if(Ze.length>0){Je&&dt&&t.texStorage2D(r.TEXTURE_2D,pe,Me,Ze[0].width,Ze[0].height);for(let Q=0,Re=Ze.length;Q<Re;Q++)he=Ze[Q],Je?G&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,he.width,he.height,Ce,Ne,he.data):t.texImage2D(r.TEXTURE_2D,Q,Me,he.width,he.height,0,Ce,Ne,he.data);M.generateMipmaps=!1}else Je?(dt&&t.texStorage2D(r.TEXTURE_2D,pe,Me,ce.width,ce.height),G&&ee(M,ce,Ce,Ne)):t.texImage2D(r.TEXTURE_2D,0,Me,ce.width,ce.height,0,Ce,Ne,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Je&&dt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,pe,Me,Ze[0].width,Ze[0].height,ce.depth);for(let Q=0,Re=Ze.length;Q<Re;Q++)if(he=Ze[Q],M.format!==Zn)if(Ce!==null)if(Je){if(G)if(M.layerUpdates.size>0){let ge=Lu(he.width,he.height,M.format,M.type);for(let de of M.layerUpdates){let Se=he.data.subarray(de*ge/he.data.BYTES_PER_ELEMENT,(de+1)*ge/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,de,he.width,he.height,1,Ce,Se)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,he.width,he.height,ce.depth,Ce,he.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Q,Me,he.width,he.height,ce.depth,0,he.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?G&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,he.width,he.height,ce.depth,Ce,Ne,he.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Q,Me,he.width,he.height,ce.depth,0,Ce,Ne,he.data)}else{Je&&dt&&t.texStorage2D(r.TEXTURE_2D,pe,Me,Ze[0].width,Ze[0].height);for(let Q=0,Re=Ze.length;Q<Re;Q++)he=Ze[Q],M.format!==Zn?Ce!==null?Je?G&&t.compressedTexSubImage2D(r.TEXTURE_2D,Q,0,0,he.width,he.height,Ce,he.data):t.compressedTexImage2D(r.TEXTURE_2D,Q,Me,he.width,he.height,0,he.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?G&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,he.width,he.height,Ce,Ne,he.data):t.texImage2D(r.TEXTURE_2D,Q,Me,he.width,he.height,0,Ce,Ne,he.data)}else if(M.isDataArrayTexture)if(Je){if(dt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,pe,Me,ce.width,ce.height,ce.depth),G)if(M.layerUpdates.size>0){let Q=Lu(ce.width,ce.height,M.format,M.type);for(let Re of M.layerUpdates){let ge=ce.data.subarray(Re*Q/ce.data.BYTES_PER_ELEMENT,(Re+1)*Q/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Re,ce.width,ce.height,1,Ce,Ne,ge)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ce,Ne,ce.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Me,ce.width,ce.height,ce.depth,0,Ce,Ne,ce.data);else if(M.isData3DTexture)Je?(dt&&t.texStorage3D(r.TEXTURE_3D,pe,Me,ce.width,ce.height,ce.depth),G&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ce,Ne,ce.data)):t.texImage3D(r.TEXTURE_3D,0,Me,ce.width,ce.height,ce.depth,0,Ce,Ne,ce.data);else if(M.isFramebufferTexture){if(dt)if(Je)t.texStorage2D(r.TEXTURE_2D,pe,Me,ce.width,ce.height);else{let Q=ce.width,Re=ce.height;for(let ge=0;ge<pe;ge++)t.texImage2D(r.TEXTURE_2D,ge,Me,Q,Re,0,Ce,Ne,null),Q>>=1,Re>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in r){let Q=r.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),ce.parentNode!==Q){Q.appendChild(ce),d.add(M),Q.onpaint=$e=>{let St=$e.changedElements;for(let xt of d)St.includes(xt.image)&&(xt.needsUpdate=!0)},Q.requestPaint();return}let Re=0,ge=r.RGBA,de=r.RGBA,Se=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,Re,ge,de,Se,ce),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Ze.length>0){if(Je&&dt){let Q=Te(Ze[0]);t.texStorage2D(r.TEXTURE_2D,pe,Me,Q.width,Q.height)}for(let Q=0,Re=Ze.length;Q<Re;Q++)he=Ze[Q],Je?G&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,Ce,Ne,he):t.texImage2D(r.TEXTURE_2D,Q,Me,Ce,Ne,he);M.generateMipmaps=!1}else if(Je){if(dt){let Q=Te(ce);t.texStorage2D(r.TEXTURE_2D,pe,Me,Q.width,Q.height)}G&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ce,Ne,ce)}else t.texImage2D(r.TEXTURE_2D,0,Me,Ce,Ne,ce);x(M)&&p(oe),be.__version=ye.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Ie(P,M,q){if(M.image.length!==6)return;let oe=B(P,M),fe=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+q);let ye=n.get(fe);if(fe.version!==ye.__version||oe===!0){t.activeTexture(r.TEXTURE0+q);let be=pt.getPrimaries(pt.workingColorSpace),ie=M.colorSpace===us?null:pt.getPrimaries(M.colorSpace),ce=M.colorSpace===us||be===ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ce=M.isCompressedTexture||M.image[0].isCompressedTexture,Ne=M.image[0]&&M.image[0].isDataTexture,Me=[];for(let de=0;de<6;de++)!Ce&&!Ne?Me[de]=m(M.image[de],!0,i.maxCubemapSize):Me[de]=Ne?M.image[de].image:M.image[de],Me[de]=le(M,Me[de]);let he=Me[0],Ze=s.convert(M.format,M.colorSpace),Je=s.convert(M.type),dt=b(M.internalFormat,Ze,Je,M.normalized,M.colorSpace),G=M.isVideoTexture!==!0,pe=ye.__version===void 0||oe===!0,Q=fe.dataReady,Re=w(M,he);re(r.TEXTURE_CUBE_MAP,M);let ge;if(Ce){G&&pe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Re,dt,he.width,he.height);for(let de=0;de<6;de++){ge=Me[de].mipmaps;for(let Se=0;Se<ge.length;Se++){let $e=ge[Se];M.format!==Zn?Ze!==null?G?Q&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se,0,0,$e.width,$e.height,Ze,$e.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se,dt,$e.width,$e.height,0,$e.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Q&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se,0,0,$e.width,$e.height,Ze,Je,$e.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se,dt,$e.width,$e.height,0,Ze,Je,$e.data)}}}else{if(ge=M.mipmaps,G&&pe){ge.length>0&&Re++;let de=Te(Me[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Re,dt,de.width,de.height)}for(let de=0;de<6;de++)if(Ne){G?Q&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Me[de].width,Me[de].height,Ze,Je,Me[de].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,dt,Me[de].width,Me[de].height,0,Ze,Je,Me[de].data);for(let Se=0;Se<ge.length;Se++){let St=ge[Se].image[de].image;G?Q&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se+1,0,0,St.width,St.height,Ze,Je,St.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se+1,dt,St.width,St.height,0,Ze,Je,St.data)}}else{G?Q&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ze,Je,Me[de]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,dt,Ze,Je,Me[de]);for(let Se=0;Se<ge.length;Se++){let $e=ge[Se];G?Q&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se+1,0,0,Ze,Je,$e.image[de]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se+1,dt,Ze,Je,$e.image[de])}}}x(M)&&p(r.TEXTURE_CUBE_MAP),ye.__version=fe.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Be(P,M,q,oe,fe,ye){let be=s.convert(q.format,q.colorSpace),ie=s.convert(q.type),ce=b(q.internalFormat,be,ie,q.normalized,q.colorSpace),Ce=n.get(M),Ne=n.get(q);if(Ne.__renderTarget=M,!Ce.__hasExternalTextures){let Me=Math.max(1,M.width>>ye),he=Math.max(1,M.height>>ye);fe===r.TEXTURE_3D||fe===r.TEXTURE_2D_ARRAY?t.texImage3D(fe,ye,ce,Me,he,M.depth,0,be,ie,null):t.texImage2D(fe,ye,ce,Me,he,0,be,ie,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),ue(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,oe,fe,Ne.__webglTexture,0,ne(M)):(fe===r.TEXTURE_2D||fe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,oe,fe,Ne.__webglTexture,ye),t.bindFramebuffer(r.FRAMEBUFFER,null)}function nt(P,M,q){if(r.bindRenderbuffer(r.RENDERBUFFER,P),M.depthBuffer){let oe=M.depthTexture,fe=oe&&oe.isDepthTexture?oe.type:null,ye=T(M.stencilBuffer,fe),be=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ue(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ne(M),ye,M.width,M.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,ne(M),ye,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,ye,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,be,r.RENDERBUFFER,P)}else{let oe=M.textures;for(let fe=0;fe<oe.length;fe++){let ye=oe[fe],be=s.convert(ye.format,ye.colorSpace),ie=s.convert(ye.type),ce=b(ye.internalFormat,be,ie,ye.normalized,ye.colorSpace);ue(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ne(M),ce,M.width,M.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,ne(M),ce,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,ce,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ze(P,M,q){let oe=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let fe=n.get(M.depthTexture);if(fe.__renderTarget=M,(!fe.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),oe){if(fe.__webglInit===void 0&&(fe.__webglInit=!0,M.depthTexture.addEventListener("dispose",I)),fe.__webglTexture===void 0){fe.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,fe.__webglTexture),re(r.TEXTURE_CUBE_MAP,M.depthTexture);let Ce=s.convert(M.depthTexture.format),Ne=s.convert(M.depthTexture.type),Me;M.depthTexture.format===Ei?Me=r.DEPTH_COMPONENT24:M.depthTexture.format===Fs&&(Me=r.DEPTH24_STENCIL8);for(let he=0;he<6;he++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Me,M.width,M.height,0,Ce,Ne,null)}}else X(M.depthTexture,0);let ye=fe.__webglTexture,be=ne(M),ie=oe?r.TEXTURE_CUBE_MAP_POSITIVE_X+q:r.TEXTURE_2D,ce=M.depthTexture.format===Fs?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ei)ue(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ce,ie,ye,0,be):r.framebufferTexture2D(r.FRAMEBUFFER,ce,ie,ye,0);else if(M.depthTexture.format===Fs)ue(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ce,ie,ye,0,be):r.framebufferTexture2D(r.FRAMEBUFFER,ce,ie,ye,0);else throw new Error("Unknown depthTexture format")}function je(P){let M=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let oe=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),oe){let fe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,oe.removeEventListener("dispose",fe)};oe.addEventListener("dispose",fe),M.__depthDisposeCallback=fe}M.__boundDepthTexture=oe}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let oe=0;oe<6;oe++)ze(M.__webglFramebuffer[oe],P,oe);else{let oe=P.texture.mipmaps;oe&&oe.length>0?ze(M.__webglFramebuffer[0],P,0):ze(M.__webglFramebuffer,P,0)}else if(q){M.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[oe]),M.__webglDepthbuffer[oe]===void 0)M.__webglDepthbuffer[oe]=r.createRenderbuffer(),nt(M.__webglDepthbuffer[oe],P,!1);else{let fe=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=M.__webglDepthbuffer[oe];r.bindRenderbuffer(r.RENDERBUFFER,ye),r.framebufferRenderbuffer(r.FRAMEBUFFER,fe,r.RENDERBUFFER,ye)}}else{let oe=P.texture.mipmaps;if(oe&&oe.length>0?t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),nt(M.__webglDepthbuffer,P,!1);else{let fe=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ye),r.framebufferRenderbuffer(r.FRAMEBUFFER,fe,r.RENDERBUFFER,ye)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function mt(P,M,q){let oe=n.get(P);M!==void 0&&Be(oe.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&je(P)}function et(P){let M=P.texture,q=n.get(P),oe=n.get(M);P.addEventListener("dispose",_);let fe=P.textures,ye=P.isWebGLCubeRenderTarget===!0,be=fe.length>1;if(be||(oe.__webglTexture===void 0&&(oe.__webglTexture=r.createTexture()),oe.__version=M.version,o.memory.textures++),ye){q.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[ie]=[];for(let ce=0;ce<M.mipmaps.length;ce++)q.__webglFramebuffer[ie][ce]=r.createFramebuffer()}else q.__webglFramebuffer[ie]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let ie=0;ie<M.mipmaps.length;ie++)q.__webglFramebuffer[ie]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(be)for(let ie=0,ce=fe.length;ie<ce;ie++){let Ce=n.get(fe[ie]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&ue(P)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ie=0;ie<fe.length;ie++){let ce=fe[ie];q.__webglColorRenderbuffer[ie]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[ie]);let Ce=s.convert(ce.format,ce.colorSpace),Ne=s.convert(ce.type),Me=b(ce.internalFormat,Ce,Ne,ce.normalized,ce.colorSpace,P.isXRRenderTarget===!0),he=ne(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,he,Me,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.RENDERBUFFER,q.__webglColorRenderbuffer[ie])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),nt(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ye){t.bindTexture(r.TEXTURE_CUBE_MAP,oe.__webglTexture),re(r.TEXTURE_CUBE_MAP,M);for(let ie=0;ie<6;ie++)if(M.mipmaps&&M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)Be(q.__webglFramebuffer[ie][ce],P,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce);else Be(q.__webglFramebuffer[ie],P,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);x(M)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ie=0,ce=fe.length;ie<ce;ie++){let Ce=fe[ie],Ne=n.get(Ce),Me=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Me=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Me,Ne.__webglTexture),re(Me,Ce),Be(q.__webglFramebuffer,P,Ce,r.COLOR_ATTACHMENT0+ie,Me,0),x(Ce)&&p(Me)}t.unbindTexture()}else{let ie=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ie,oe.__webglTexture),re(ie,M),M.mipmaps&&M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)Be(q.__webglFramebuffer[ce],P,M,r.COLOR_ATTACHMENT0,ie,ce);else Be(q.__webglFramebuffer,P,M,r.COLOR_ATTACHMENT0,ie,0);x(M)&&p(ie),t.unbindTexture()}P.depthBuffer&&je(P)}function me(P){let M=P.textures;for(let q=0,oe=M.length;q<oe;q++){let fe=M[q];if(x(fe)){let ye=y(P),be=n.get(fe).__webglTexture;t.bindTexture(ye,be),p(ye),t.unbindTexture()}}}let _e=[],ut=[];function U(P){if(P.samples>0){if(ue(P)===!1){let M=P.textures,q=P.width,oe=P.height,fe=r.COLOR_BUFFER_BIT,ye=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,be=n.get(P),ie=M.length>1;if(ie)for(let Ce=0;Ce<M.length;Ce++)t.bindFramebuffer(r.FRAMEBUFFER,be.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,be.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let ce=P.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ce=0;Ce<M.length;Ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(fe|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(fe|=r.STENCIL_BUFFER_BIT)),ie){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,be.__webglColorRenderbuffer[Ce]);let Ne=n.get(M[Ce]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ne,0)}r.blitFramebuffer(0,0,q,oe,0,0,q,oe,fe,r.NEAREST),c===!0&&(_e.length=0,ut.length=0,_e.push(r.COLOR_ATTACHMENT0+Ce),P.depthBuffer&&P.resolveDepthBuffer===!1&&(_e.push(ye),ut.push(ye),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ut)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ie)for(let Ce=0;Ce<M.length;Ce++){t.bindFramebuffer(r.FRAMEBUFFER,be.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,be.__webglColorRenderbuffer[Ce]);let Ne=n.get(M[Ce]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,be.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.TEXTURE_2D,Ne,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let M=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function ne(P){return Math.min(i.maxSamples,P.samples)}function ue(P){let M=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ve(P){let M=o.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function le(P,M){let q=P.colorSpace,oe=P.format,fe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Ln&&q!==us&&(pt.getTransfer(q)===Lt?(oe!==Zn||fe!==kn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",q)),M}function Te(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.getTextureUnits=O,this.setTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=K,this.setTexture3D=se,this.setTextureCube=ae,this.rebindTextures=mt,this.setupRenderTarget=et,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=U,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=ue,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Tb(r,e){function t(n,i=us){let s,o=pt.getTransfer(i);if(n===kn)return r.UNSIGNED_BYTE;if(n===tl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===yu)return r.BYTE;if(n===_u)return r.SHORT;if(n===ao)return r.UNSIGNED_SHORT;if(n===el)return r.INT;if(n===pi)return r.UNSIGNED_INT;if(n===jn)return r.FLOAT;if(n===Ui)return r.HALF_FLOAT;if(n===Su)return r.ALPHA;if(n===wu)return r.RGB;if(n===Zn)return r.RGBA;if(n===Ei)return r.DEPTH_COMPONENT;if(n===Fs)return r.DEPTH_STENCIL;if(n===il)return r.RED;if(n===sl)return r.RED_INTEGER;if(n===Ds)return r.RG;if(n===rl)return r.RG_INTEGER;if(n===ol)return r.RGBA_INTEGER;if(n===ma||n===ga||n===xa||n===va)if(o===Lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ma)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ma)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===cl||n===ll||n===hl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===al)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===dl||n===fl||n===pl||n===ml||n===ya||n===gl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ul||n===dl)return o===Lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===fl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return s.COMPRESSED_R11_EAC;if(n===ml)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return s.COMPRESSED_RG11_EAC;if(n===gl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===vl||n===yl||n===_l||n===bl||n===Ml||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Cl||n===Rl||n===Il)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===xl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Ll||n===Nl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Pl)return o===Lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Dl||n===_a||n===Bl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Fl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_a)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===co?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Ab=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:Ab,fragmentShader:Eb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends Ci{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new Xu,x={},p=t.getContextAttributes(),y=null,b=null,T=[],w=[],I=new lt,_=null,S=new vn;S.viewport=new Dt;let R=new vn;R.viewport=new Dt;let C=[S,R],F=new Zc,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let J=T[B];return J===void 0&&(J=new Kr,T[B]=J),J.getTargetRaySpace()},this.getControllerGrip=function(B){let J=T[B];return J===void 0&&(J=new Kr,T[B]=J),J.getGripSpace()},this.getHand=function(B){let J=T[B];return J===void 0&&(J=new Kr,T[B]=J),J.getHandSpace()};function L(B){let J=w.indexOf(B.inputSource);if(J===-1)return;let ee=T[J];ee!==void 0&&(ee.update(B.inputSource,B.frame,l||o),ee.dispatchEvent({type:B.type,data:B.inputSource}))}function D(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",k);for(let B=0;B<T.length;B++){let J=w[B];J!==null&&(w[B]=null,T[B].disconnect(J))}N=null,O=null,m.reset();for(let B in x)delete x[B];e.setRenderTarget(y),f=null,u=null,d=null,i=null,b=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",D),i.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,we=null,Ie=null;p.depth&&(Ie=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=p.stencil?Fs:Ei,we=p.stencil?co:pi);let Be={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Be),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Nn(u.textureWidth,u.textureHeight,{format:Zn,type:kn,depthTexture:new rs(u.textureWidth,u.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ee={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Nn(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),re.setContext(i),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(B){for(let J=0;J<B.removed.length;J++){let ee=B.removed[J],we=w.indexOf(ee);we>=0&&(w[we]=null,T[we].disconnect(ee))}for(let J=0;J<B.added.length;J++){let ee=B.added[J],we=w.indexOf(ee);if(we===-1){for(let Be=0;Be<T.length;Be++)if(Be>=w.length){w.push(ee),we=Be;break}else if(w[Be]===null){w[Be]=ee,we=Be;break}if(we===-1)break}let Ie=T[we];Ie&&Ie.connect(ee)}}let X=new V,K=new V;function se(B,J,ee){X.setFromMatrixPosition(J.matrixWorld),K.setFromMatrixPosition(ee.matrixWorld);let we=X.distanceTo(K),Ie=J.projectionMatrix.elements,Be=ee.projectionMatrix.elements,nt=Ie[14]/(Ie[10]-1),ze=Ie[14]/(Ie[10]+1),je=(Ie[9]+1)/Ie[5],mt=(Ie[9]-1)/Ie[5],et=(Ie[8]-1)/Ie[0],me=(Be[8]+1)/Be[0],_e=nt*et,ut=nt*me,U=we/(-et+me),ne=U*-et;if(J.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(ne),B.translateZ(U),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),Ie[10]===-1)B.projectionMatrix.copy(J.projectionMatrix),B.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let ue=nt+U,ve=ze+U,le=_e-ne,Te=ut+(we-ne),P=je*ze/ve*ue,M=mt*ze/ve*ue;B.projectionMatrix.makePerspective(le,Te,P,M,ue,ve),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function ae(B,J){J===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(J.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let J=B.near,ee=B.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(ee=m.depthFar)),F.near=R.near=S.near=J,F.far=R.far=S.far=ee,(N!==F.near||O!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),N=F.near,O=F.far),F.layers.mask=B.layers.mask|6,S.layers.mask=F.layers.mask&-5,R.layers.mask=F.layers.mask&-3;let we=B.parent,Ie=F.cameras;ae(F,we);for(let Be=0;Be<Ie.length;Be++)ae(Ie[Be],we);Ie.length===2?se(F,S,R):F.projectionMatrix.copy(S.projectionMatrix),te(B,F,we)};function te(B,J,ee){ee===null?B.matrix.copy(J.matrixWorld):(B.matrix.copy(ee.matrixWorld),B.matrix.invert(),B.matrix.multiply(J.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(J.projectionMatrix),B.projectionMatrixInverse.copy(J.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ir*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(B){c=B,u!==null&&(u.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(B){return x[B]};let Le=null;function j(B,J){if(h=J.getViewerPose(l||o),g=J,h!==null){let ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let we=!1;ee.length!==F.cameras.length&&(F.cameras.length=0,we=!0);for(let ze=0;ze<ee.length;ze++){let je=ee[ze],mt=null;if(f!==null)mt=f.getViewport(je);else{let me=d.getViewSubImage(u,je);mt=me.viewport,ze===0&&(e.setRenderTargetTextures(b,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(b))}let et=C[ze];et===void 0&&(et=new vn,et.layers.enable(ze),et.viewport=new Dt,C[ze]=et),et.matrix.fromArray(je.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(je.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(mt.x,mt.y,mt.width,mt.height),ze===0&&(F.matrix.copy(et.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),we===!0&&F.cameras.push(et)}let Ie=i.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let ze=d.getDepthInformation(ee[0]);ze&&ze.isValid&&ze.texture&&m.init(ze,i.renderState)}if(Ie&&Ie.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let ze=0;ze<ee.length;ze++){let je=ee[ze].camera;if(je){let mt=x[je];mt||(mt=new ia,x[je]=mt);let et=d.getCameraImage(je);mt.sourceTexture=et}}}}for(let ee=0;ee<T.length;ee++){let we=w[ee],Ie=T[ee];we!==null&&Ie!==void 0&&Ie.update(we,J,l||o)}Le&&Le(B,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let re=new mm;re.setAnimationLoop(j),this.setAnimationLoop=function(B){Le=B},this.dispose=function(){}}},Cb=new Ke,bm=new at;bm.set(-1,0,0,0,1,0,0,0,1);function Rb(r,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Ru(r)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,p,y,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(m,x):x.isMeshLambertMaterial?(s(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(m,x),d(m,x)):x.isMeshPhongMaterial?(s(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(m,x),u(m,x),x.isMeshPhysicalMaterial&&f(m,x,b)):x.isMeshMatcapMaterial?(s(m,x),g(m,x)):x.isMeshDepthMaterial?s(m,x):x.isMeshDistanceMaterial?(s(m,x),v(m,x)):x.isMeshNormalMaterial?s(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?c(m,x,p,y):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Dn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Dn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let p=e.get(x),y=p.envMap,b=p.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Cb.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bm),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,p,y){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*p,m.scale.value=y*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,p){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Dn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=p.texture,m.transmissionSamplerSize.value.set(p.width,p.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let p=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(p.matrixWorld),m.nearDistance.value=p.shadow.camera.near,m.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ib(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(p,y){let b=y.program;n.uniformBlockBinding(p,b)}function l(p,y){let b=i[p.id];b===void 0&&(g(p),b=h(p),i[p.id]=b,p.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(p,T);let w=e.render.frame;s[p.id]!==w&&(u(p),s[p.id]=w)}function h(p){let y=d();p.__bindingPointIndex=y;let b=r.createBuffer(),T=p.__size,w=p.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,T,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,b),b}function d(){for(let p=0;p<a;p++)if(o.indexOf(p)===-1)return o.push(p),p;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(p){let y=i[p.id],b=p.uniforms,T=p.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let w=0,I=b.length;w<I;w++){let _=Array.isArray(b[w])?b[w]:[b[w]];for(let S=0,R=_.length;S<R;S++){let C=_[S];if(f(C,w,S,T)===!0){let F=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],O=0;for(let L=0;L<N.length;L++){let D=N[L],k=v(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,r.bufferSubData(r.UNIFORM_BUFFER,F+O,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):ArrayBuffer.isView(D)?C.__data.set(new D.constructor(D.buffer,D.byteOffset,C.__data.length)):(D.toArray(C.__data,O),O+=k.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(p,y,b,T){let w=p.value,I=y+"_"+b;if(T[I]===void 0)return typeof w=="number"||typeof w=="boolean"?T[I]=w:ArrayBuffer.isView(w)?T[I]=w.slice():T[I]=w.clone(),!0;{let _=T[I];if(typeof w=="number"||typeof w=="boolean"){if(_!==w)return T[I]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(_.equals(w)===!1)return _.copy(w),!0}}return!1}function g(p){let y=p.uniforms,b=0,T=16;for(let I=0,_=y.length;I<_;I++){let S=Array.isArray(y[I])?y[I]:[y[I]];for(let R=0,C=S.length;R<C;R++){let F=S[R],N=Array.isArray(F.value)?F.value:[F.value];for(let O=0,L=N.length;O<L;O++){let D=N[O],k=v(D),X=b%T,K=X%k.boundary,se=X+K;b+=K,se!==0&&T-se<k.storage&&(b+=T-se),F.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=k.storage}}}let w=b%T;return w>0&&(b+=T-w),p.__size=b,p.__cache={},this}function v(p){let y={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(y.boundary=4,y.storage=4):p.isVector2?(y.boundary=8,y.storage=8):p.isVector3||p.isColor?(y.boundary=16,y.storage=12):p.isVector4?(y.boundary=16,y.storage=16):p.isMatrix3?(y.boundary=48,y.storage=48):p.isMatrix4?(y.boundary=64,y.storage=64):p.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(y.boundary=16,y.storage=p.byteLength):We("WebGLRenderer: Unsupported uniform value type.",p),y}function m(p){let y=p.target;y.removeEventListener("dispose",m);let b=o.indexOf(y.__bindingPointIndex);o.splice(b,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function x(){for(let p in i)r.deleteBuffer(i[p]);o=[],i={},s={}}return{bind:c,update:l,dispose:x}}var Pb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function Lb(){return Oi===null&&(Oi=new eo(Pb,16,16,Ds,Ui),Oi.name="DFG_LUT",Oi.minFilter=en,Oi.magFilter=en,Oi.wrapS=Qn,Oi.wrapT=Qn,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Hl=class{constructor(e={}){let{canvas:t=zp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=kn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=f,m=new Set([ol,rl,sl]),x=new Set([kn,pi,ao,co,tl,nl]),p=new Uint32Array(4),y=new Int32Array(4),b=new V,T=null,w=null,I=[],_=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,F=null;this._outputColorSpace=Vt;let N=0,O=0,L=null,D=-1,k=null,X=new Dt,K=new Dt,se=null,ae=new ke(0),te=0,Le=t.width,j=t.height,re=1,B=null,J=null,ee=new Dt(0,0,Le,j),we=new Dt(0,0,Le,j),Ie=!1,Be=new to,nt=!1,ze=!1,je=new Ke,mt=new V,et=new Dt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ut(){return L===null?re:1}let U=n;function ne(A,W){return t.getContext(A,W)}try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",$e,!1),U===null){let W="webgl2";if(U=ne(W,A),U===null)throw ne(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw Qe("WebGLRenderer: "+A.message),A}let ue,ve,le,Te,P,M,q,oe,fe,ye,be,ie,ce,Ce,Ne,Me,he,Ze,Je,dt,G,pe,Q;function Re(){ue=new zy(U),ue.init(),G=new Tb(U,ue),ve=new Py(U,ue,e,G),le=new Sb(U,ue),ve.reversedDepthBuffer&&u&&le.buffers.depth.setReversed(!0),Te=new Gy(U),P=new lb,M=new wb(U,ue,le,P,ve,G,Te),q=new Oy(R),oe=new X0(U),pe=new Ry(U,oe),fe=new ky(U,oe,Te,pe),ye=new Wy(U,fe,oe,pe,Te),Ze=new Hy(U,ve,M),Ne=new Ly(P),be=new cb(R,q,ue,ve,pe,Ne),ie=new Rb(R,P),ce=new ub,Ce=new xb(ue),he=new Cy(R,q,le,ye,g,c),Me=new Mb(R,ye,ve),Q=new Ib(U,Te,ve,le),Je=new Iy(U,ue,Te),dt=new Vy(U,ue,Te),Te.programs=be.programs,R.capabilities=ve,R.extensions=ue,R.properties=P,R.renderLists=ce,R.shadowMap=Me,R.state=le,R.info=Te}Re(),v!==kn&&(S=new Xy(v,t.width,t.height,i,s));let ge=new Yu(R,U);this.xr=ge,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=ue.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ue.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(A){A!==void 0&&(re=A,this.setSize(Le,j,!1))},this.getSize=function(A){return A.set(Le,j)},this.setSize=function(A,W,$=!0){if(ge.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=A,j=W,t.width=Math.floor(A*re),t.height=Math.floor(W*re),$===!0&&(t.style.width=A+"px",t.style.height=W+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(Le*re,j*re).floor()},this.setDrawingBufferSize=function(A,W,$){Le=A,j=W,re=$,t.width=Math.floor(A*$),t.height=Math.floor(W*$),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(v===kn){Qe("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){We("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(X)},this.getViewport=function(A){return A.copy(ee)},this.setViewport=function(A,W,$,Y){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,W,$,Y),le.viewport(X.copy(ee).multiplyScalar(re).round())},this.getScissor=function(A){return A.copy(we)},this.setScissor=function(A,W,$,Y){A.isVector4?we.set(A.x,A.y,A.z,A.w):we.set(A,W,$,Y),le.scissor(K.copy(we).multiplyScalar(re).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(A){le.setScissorTest(Ie=A)},this.setOpaqueSort=function(A){B=A},this.setTransparentSort=function(A){J=A},this.getClearColor=function(A){return A.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,$=!0){let Y=0;if(A){let Z=!1;if(L!==null){let Ae=L.texture.format;Z=m.has(Ae)}if(Z){let Ae=L.texture.type,Ue=x.has(Ae),Ee=he.getClearColor(),Oe=he.getClearAlpha(),He=Ee.r,ot=Ee.g,it=Ee.b;Ue?(p[0]=He,p[1]=ot,p[2]=it,p[3]=Oe,U.clearBufferuiv(U.COLOR,0,p)):(y[0]=He,y[1]=ot,y[2]=it,y[3]=Oe,U.clearBufferiv(U.COLOR,0,y))}else Y|=U.COLOR_BUFFER_BIT}W&&(Y|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),he.dispose(),ce.dispose(),Ce.dispose(),P.dispose(),q.dispose(),ye.dispose(),pe.dispose(),Q.dispose(),be.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Xi),ge.removeEventListener("sessionend",gi),xi.stop()};function de(A){A.preventDefault(),qo("WebGLRenderer: Context Lost."),C=!0}function Se(){qo("WebGLRenderer: Context Restored."),C=!1;let A=Te.autoReset,W=Me.enabled,$=Me.autoUpdate,Y=Me.needsUpdate,Z=Me.type;Re(),Te.autoReset=A,Me.enabled=W,Me.autoUpdate=$,Me.needsUpdate=Y,Me.type=Z}function $e(A){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function St(A){let W=A.target;W.removeEventListener("dispose",St),xt(W)}function xt(A){Bt(A),P.remove(A)}function Bt(A){let W=P.get(A).programs;W!==void 0&&(W.forEach(function($){be.releaseProgram($)}),A.isShaderMaterial&&be.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,$,Y,Z,Ae){W===null&&(W=me);let Ue=Z.isMesh&&Z.matrixWorld.determinant()<0,Ee=Oa(A,W,$,Y,Z);le.setMaterial(Y,Ue);let Oe=$.index,He=1;if(Y.wireframe===!0){if(Oe=fe.getWireframeAttribute($),Oe===void 0)return;He=2}let ot=$.drawRange,it=$.attributes.position,qe=ot.start*He,Et=(ot.start+ot.count)*He;Ae!==null&&(qe=Math.max(qe,Ae.start*He),Et=Math.min(Et,(Ae.start+Ae.count)*He)),Oe!==null?(qe=Math.max(qe,0),Et=Math.min(Et,Oe.count)):it!=null&&(qe=Math.max(qe,0),Et=Math.min(Et,it.count));let kt=Et-qe;if(kt<0||kt===1/0)return;pe.setup(Z,Y,Ee,$,Oe);let Tt,Mt=Je;if(Oe!==null&&(Tt=oe.get(Oe),Mt=dt,Mt.setIndex(Tt)),Z.isMesh)Y.wireframe===!0?(le.setLineWidth(Y.wireframeLinewidth*ut()),Mt.setMode(U.LINES)):Mt.setMode(U.TRIANGLES);else if(Z.isLine){let Ht=Y.linewidth;Ht===void 0&&(Ht=1),le.setLineWidth(Ht*ut()),Z.isLineSegments?Mt.setMode(U.LINES):Z.isLineLoop?Mt.setMode(U.LINE_LOOP):Mt.setMode(U.LINE_STRIP)}else Z.isPoints?Mt.setMode(U.POINTS):Z.isSprite&&Mt.setMode(U.TRIANGLES);if(Z.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Mt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ht=Z._multiDrawStarts,Fe=Z._multiDrawCounts,Mn=Z._multiDrawCount,vt=Oe?oe.get(Oe).bytesPerElement:1,Sn=P.get(Y).currentProgram.getUniforms();for(let Gn=0;Gn<Mn;Gn++)Sn.setValue(U,"_gl_DrawID",Gn),Mt.render(Ht[Gn]/vt,Fe[Gn])}else if(Z.isInstancedMesh)Mt.renderInstances(qe,kt,Z.count);else if($.isInstancedBufferGeometry){let Ht=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Fe=Math.min($.instanceCount,Ht);Mt.renderInstances(qe,kt,Fe)}else Mt.render(qe,kt)};function zt(A,W,$){A.transparent===!0&&A.side===nn&&A.forceSinglePass===!1?(A.side=Dn,A.needsUpdate=!0,vs(A,W,$),A.side=ui,A.needsUpdate=!0,vs(A,W,$),A.side=nn):vs(A,W,$)}this.compile=function(A,W,$=null){$===null&&($=A),w=Ce.get($),w.init(W),_.push(w),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),A!==$&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights();let Y=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ae=Z.material;if(Ae)if(Array.isArray(Ae))for(let Ue=0;Ue<Ae.length;Ue++){let Ee=Ae[Ue];zt(Ee,$,Z),Y.add(Ee)}else zt(Ae,$,Z),Y.add(Ae)}),w=_.pop(),Y},this.compileAsync=function(A,W,$=null){let Y=this.compile(A,W,$);return new Promise(Z=>{function Ae(){if(Y.forEach(function(Ue){P.get(Ue).currentProgram.isReady()&&Y.delete(Ue)}),Y.size===0){Z(A);return}setTimeout(Ae,10)}ue.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Ye=null;function gn(A){Ye&&Ye(A)}function Xi(){xi.stop()}function gi(){xi.start()}let xi=new mm;xi.setAnimationLoop(gn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(A){Ye=A,ge.setAnimationLoop(A),A===null?xi.stop():xi.start()},ge.addEventListener("sessionstart",Xi),ge.addEventListener("sessionend",gi),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;F!==null&&F.renderStart(A,W);let $=ge.enabled===!0&&ge.isPresenting===!0,Y=S!==null&&(L===null||$)&&S.begin(R,L);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(W),W=ge.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,W,L),w=Ce.get(A,_.length),w.init(W),w.state.textureUnits=M.getTextureUnits(),_.push(w),je.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Be.setFromProjectionMatrix(je,li,W.reversedDepth),ze=this.localClippingEnabled,nt=Ne.init(this.clippingPlanes,ze),T=ce.get(A,I.length),T.init(),I.push(T),ge.enabled===!0&&ge.isPresenting===!0){let Ue=R.xr.getDepthSensingMesh();Ue!==null&&vi(Ue,W,-1/0,R.sortObjects)}vi(A,W,0,R.sortObjects),T.finish(),R.sortObjects===!0&&T.sort(B,J),_e=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,_e&&he.addToRenderList(T,A),this.info.render.frame++,nt===!0&&Ne.beginShadows();let Z=w.state.shadowsArray;if(Me.render(Z,A,W),nt===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Y&&S.hasRenderPass())===!1){let Ue=T.opaque,Ee=T.transmissive;if(w.setupLights(),W.isArrayCamera){let Oe=W.cameras;if(Ee.length>0)for(let He=0,ot=Oe.length;He<ot;He++){let it=Oe[He];gs(Ue,Ee,A,it)}_e&&he.render(A);for(let He=0,ot=Oe.length;He<ot;He++){let it=Oe[He];Yi(T,A,it,it.viewport)}}else Ee.length>0&&gs(Ue,Ee,A,W),_e&&he.render(A),Yi(T,A,W)}L!==null&&O===0&&(M.updateMultisampleRenderTarget(L),M.updateRenderTargetMipmap(L)),Y&&S.end(R),A.isScene===!0&&A.onAfterRender(R,A,W),pe.resetDefaultState(),D=-1,k=null,_.pop(),_.length>0?(w=_[_.length-1],M.setTextureUnits(w.state.textureUnits),nt===!0&&Ne.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,I.pop(),I.length>0?T=I[I.length-1]:T=null,F!==null&&F.renderEnd()};function vi(A,W,$,Y){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLightProbeGrid)w.pushLightProbeGrid(A);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Be.intersectsSprite(A)){Y&&et.setFromMatrixPosition(A.matrixWorld).applyMatrix4(je);let Ue=ye.update(A),Ee=A.material;Ee.visible&&T.push(A,Ue,Ee,$,et.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Be.intersectsObject(A))){let Ue=ye.update(A),Ee=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),et.copy(A.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),et.copy(Ue.boundingSphere.center)),et.applyMatrix4(A.matrixWorld).applyMatrix4(je)),Array.isArray(Ee)){let Oe=Ue.groups;for(let He=0,ot=Oe.length;He<ot;He++){let it=Oe[He],qe=Ee[it.materialIndex];qe&&qe.visible&&T.push(A,Ue,qe,$,et.z,it)}}else Ee.visible&&T.push(A,Ue,Ee,$,et.z,null)}}let Ae=A.children;for(let Ue=0,Ee=Ae.length;Ue<Ee;Ue++)vi(Ae[Ue],W,$,Y)}function Yi(A,W,$,Y){let{opaque:Z,transmissive:Ae,transparent:Ue}=A;w.setupLightsView($),nt===!0&&Ne.setGlobalState(R.clippingPlanes,$),Y&&le.viewport(X.copy(Y)),Z.length>0&&yi(Z,W,$),Ae.length>0&&yi(Ae,W,$),Ue.length>0&&yi(Ue,W,$),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function gs(A,W,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let qe=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new Nn(1,1,{generateMipmaps:!0,type:qe?Ui:kn,minFilter:fi,samples:Math.max(4,ve.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Ae=w.state.transmissionRenderTarget[Y.id],Ue=Y.viewport||X;Ae.setSize(Ue.z*R.transmissionResolutionScale,Ue.w*R.transmissionResolutionScale);let Ee=R.getRenderTarget(),Oe=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(ae),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),_e&&he.render($);let ot=R.toneMapping;R.toneMapping=di;let it=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),nt===!0&&Ne.setGlobalState(R.clippingPlanes,Y),yi(A,$,Y),M.updateMultisampleRenderTarget(Ae),M.updateRenderTargetMipmap(Ae),ue.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Et=0,kt=W.length;Et<kt;Et++){let Tt=W[Et],{object:Mt,geometry:Ht,material:Fe,group:Mn}=Tt;if(Fe.side===nn&&Mt.layers.test(Y.layers)){let vt=Fe.side;Fe.side=Dn,Fe.needsUpdate=!0,xs(Mt,$,Y,Ht,Fe,Mn),Fe.side=vt,Fe.needsUpdate=!0,qe=!0}}qe===!0&&(M.updateMultisampleRenderTarget(Ae),M.updateRenderTargetMipmap(Ae))}R.setRenderTarget(Ee,Oe,He),R.setClearColor(ae,te),it!==void 0&&(Y.viewport=it),R.toneMapping=ot}function yi(A,W,$){let Y=W.isScene===!0?W.overrideMaterial:null;for(let Z=0,Ae=A.length;Z<Ae;Z++){let Ue=A[Z],{object:Ee,geometry:Oe,group:He}=Ue,ot=Ue.material;ot.allowOverride===!0&&Y!==null&&(ot=Y),Ee.layers.test($.layers)&&xs(Ee,W,$,Oe,ot,He)}}function xs(A,W,$,Y,Z,Ae){A.onBeforeRender(R,W,$,Y,Z,Ae),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(R,W,$,Y,A,Ae),Z.transparent===!0&&Z.side===nn&&Z.forceSinglePass===!1?(Z.side=Dn,Z.needsUpdate=!0,R.renderBufferDirect($,W,Y,Z,A,Ae),Z.side=ui,Z.needsUpdate=!0,R.renderBufferDirect($,W,Y,Z,A,Ae),Z.side=nn):R.renderBufferDirect($,W,Y,Z,A,Ae),A.onAfterRender(R,W,$,Y,Z,Ae)}function vs(A,W,$){W.isScene!==!0&&(W=me);let Y=P.get(A),Z=w.state.lights,Ae=w.state.shadowsArray,Ue=Z.state.version,Ee=be.getParameters(A,Z.state,Ae,W,$,w.state.lightProbeGridArray),Oe=be.getProgramCacheKey(Ee),He=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,Y.fog=W.fog;let ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=q.get(A.envMap||Y.environment,ot),Y.envMapRotation=Y.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",St),He=new Map,Y.programs=He);let it=He.get(Oe);if(it!==void 0){if(Y.currentProgram===it&&Y.lightsStateVersion===Ue)return ji(A,Ee),it}else Ee.uniforms=be.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,$,Ee),A.onBeforeCompile(Ee,R),it=be.acquireProgram(Ee,Oe),He.set(Oe,it),Y.uniforms=Ee.uniforms;let qe=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(qe.clippingPlanes=Ne.uniform),ji(A,Ee),Y.needsLights=ii(A),Y.lightsStateVersion=Ue,Y.needsLights&&(qe.ambientLightColor.value=Z.state.ambient,qe.lightProbe.value=Z.state.probe,qe.directionalLights.value=Z.state.directional,qe.directionalLightShadows.value=Z.state.directionalShadow,qe.spotLights.value=Z.state.spot,qe.spotLightShadows.value=Z.state.spotShadow,qe.rectAreaLights.value=Z.state.rectArea,qe.ltc_1.value=Z.state.rectAreaLTC1,qe.ltc_2.value=Z.state.rectAreaLTC2,qe.pointLights.value=Z.state.point,qe.pointLightShadows.value=Z.state.pointShadow,qe.hemisphereLights.value=Z.state.hemi,qe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,qe.spotLightMatrix.value=Z.state.spotLightMatrix,qe.spotLightMap.value=Z.state.spotLightMap,qe.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.lightProbeGrid=w.state.lightProbeGridArray.length>0,Y.currentProgram=it,Y.uniformsList=null,it}function So(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=uo.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function ji(A,W){let $=P.get(A);$.outputColorSpace=W.outputColorSpace,$.batching=W.batching,$.batchingColor=W.batchingColor,$.instancing=W.instancing,$.instancingColor=W.instancingColor,$.instancingMorph=W.instancingMorph,$.skinning=W.skinning,$.morphTargets=W.morphTargets,$.morphNormals=W.morphNormals,$.morphColors=W.morphColors,$.morphTargetsCount=W.morphTargetsCount,$.numClippingPlanes=W.numClippingPlanes,$.numIntersection=W.numClipIntersection,$.vertexAlphas=W.vertexAlphas,$.vertexTangents=W.vertexTangents,$.toneMapping=W.toneMapping}function Gs(A,W){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;b.setFromMatrixPosition(W.matrixWorld);for(let $=0,Y=A.length;$<Y;$++){let Z=A[$];if(Z.texture!==null&&Z.boundingBox.containsPoint(b))return Z}return null}function Oa(A,W,$,Y,Z){W.isScene!==!0&&(W=me),M.resetTextureUnits();let Ae=W.fog,Ue=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?W.environment:null,Ee=L===null?R.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:pt.workingColorSpace,Oe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,He=q.get(Y.envMap||Ue,Oe),ot=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,it=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),qe=!!$.morphAttributes.position,Et=!!$.morphAttributes.normal,kt=!!$.morphAttributes.color,Tt=di;Y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Tt=R.toneMapping);let Mt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ht=Mt!==void 0?Mt.length:0,Fe=P.get(Y),Mn=w.state.lights;if(nt===!0&&(ze===!0||A!==k)){let Pt=A===k&&Y.id===D;Ne.setState(Y,A,Pt)}let vt=!1;Y.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Mn.state.version||Fe.outputColorSpace!==Ee||Z.isBatchedMesh&&Fe.batching===!1||!Z.isBatchedMesh&&Fe.batching===!0||Z.isBatchedMesh&&Fe.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Fe.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Fe.instancing===!1||!Z.isInstancedMesh&&Fe.instancing===!0||Z.isSkinnedMesh&&Fe.skinning===!1||!Z.isSkinnedMesh&&Fe.skinning===!0||Z.isInstancedMesh&&Fe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Fe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Fe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Fe.instancingMorph===!1&&Z.morphTexture!==null||Fe.envMap!==He||Y.fog===!0&&Fe.fog!==Ae||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Ne.numPlanes||Fe.numIntersection!==Ne.numIntersection)||Fe.vertexAlphas!==ot||Fe.vertexTangents!==it||Fe.morphTargets!==qe||Fe.morphNormals!==Et||Fe.morphColors!==kt||Fe.toneMapping!==Tt||Fe.morphTargetsCount!==Ht||!!Fe.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(vt=!0):(vt=!0,Fe.__version=Y.version);let Sn=Fe.currentProgram;vt===!0&&(Sn=vs(Y,W,Z),F&&Y.isNodeMaterial&&F.onUpdateProgram(Y,Sn,Fe));let Gn=!1,Hn=!1,ys=!1,It=Sn.getUniforms(),Xt=Fe.uniforms;if(le.useProgram(Sn.program)&&(Gn=!0,Hn=!0,ys=!0),Y.id!==D&&(D=Y.id,Hn=!0),Fe.needsLights){let Pt=Gs(w.state.lightProbeGridArray,Z);Fe.lightProbeGrid!==Pt&&(Fe.lightProbeGrid=Pt,Hn=!0)}if(Gn||k!==A){le.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),It.setValue(U,"projectionMatrix",A.projectionMatrix),It.setValue(U,"viewMatrix",A.matrixWorldInverse);let wn=It.map.cameraPosition;wn!==void 0&&wn.setValue(U,mt.setFromMatrixPosition(A.matrixWorld)),ve.logarithmicDepthBuffer&&It.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&It.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),k!==A&&(k=A,Hn=!0,ys=!0)}if(Fe.needsLights&&(Mn.state.directionalShadowMap.length>0&&It.setValue(U,"directionalShadowMap",Mn.state.directionalShadowMap,M),Mn.state.spotShadowMap.length>0&&It.setValue(U,"spotShadowMap",Mn.state.spotShadowMap,M),Mn.state.pointShadowMap.length>0&&It.setValue(U,"pointShadowMap",Mn.state.pointShadowMap,M)),Z.isSkinnedMesh){It.setOptional(U,Z,"bindMatrix"),It.setOptional(U,Z,"bindMatrixInverse");let Pt=Z.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),It.setValue(U,"boneTexture",Pt.boneTexture,M))}Z.isBatchedMesh&&(It.setOptional(U,Z,"batchingTexture"),It.setValue(U,"batchingTexture",Z._matricesTexture,M),It.setOptional(U,Z,"batchingIdTexture"),It.setValue(U,"batchingIdTexture",Z._indirectTexture,M),It.setOptional(U,Z,"batchingColorTexture"),Z._colorsTexture!==null&&It.setValue(U,"batchingColorTexture",Z._colorsTexture,M));let $n=$.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&Ze.update(Z,$,Sn),(Hn||Fe.receiveShadow!==Z.receiveShadow)&&(Fe.receiveShadow=Z.receiveShadow,It.setValue(U,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&W.environment!==null&&(Xt.envMapIntensity.value=W.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=Lb()),Hn){if(It.setValue(U,"toneMappingExposure",R.toneMappingExposure),Fe.needsLights&&_i(Xt,ys),Ae&&Y.fog===!0&&ie.refreshFogUniforms(Xt,Ae),ie.refreshMaterialUniforms(Xt,Y,re,j,w.state.transmissionRenderTarget[A.id]),Fe.needsLights&&Fe.lightProbeGrid){let Pt=Fe.lightProbeGrid;Xt.probesSH.value=Pt.texture,Xt.probesMin.value.copy(Pt.boundingBox.min),Xt.probesMax.value.copy(Pt.boundingBox.max),Xt.probesResolution.value.copy(Pt.resolution)}uo.upload(U,So(Fe),Xt,M)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(uo.upload(U,So(Fe),Xt,M),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&It.setValue(U,"center",Z.center),It.setValue(U,"modelViewMatrix",Z.modelViewMatrix),It.setValue(U,"normalMatrix",Z.normalMatrix),It.setValue(U,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Pt=Y.uniformsGroups;for(let wn=0,_s=Pt.length;wn<_s;wn++){let ka=Pt[wn];Q.update(ka,Sn),Q.bind(ka,Sn)}}return Sn}function _i(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function ii(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,W,$){let Y=P.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),P.get(A.texture).__webglTexture=W,P.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let $=P.get(A);$.__webglFramebuffer=W,$.__useDefaultFramebuffer=W===void 0};let wr=U.createFramebuffer();this.setRenderTarget=function(A,W=0,$=0){L=A,N=W,O=$;let Y=null,Z=!1,Ae=!1;if(A){let Ee=P.get(A);if(Ee.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(U.FRAMEBUFFER,Ee.__webglFramebuffer),X.copy(A.viewport),K.copy(A.scissor),se=A.scissorTest,le.viewport(X),le.scissor(K),le.setScissorTest(se),D=-1;return}else if(Ee.__webglFramebuffer===void 0)M.setupRenderTarget(A);else if(Ee.__hasExternalTextures)M.rebindTextures(A,P.get(A.texture).__webglTexture,P.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ot=A.depthTexture;if(Ee.__boundDepthTexture!==ot){if(ot!==null&&P.has(ot)&&(A.width!==ot.image.width||A.height!==ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(A)}}let Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ae=!0);let He=P.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[W])?Y=He[W][$]:Y=He[W],Z=!0):A.samples>0&&M.useMultisampledRTT(A)===!1?Y=P.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?Y=He[$]:Y=He,X.copy(A.viewport),K.copy(A.scissor),se=A.scissorTest}else X.copy(ee).multiplyScalar(re).floor(),K.copy(we).multiplyScalar(re).floor(),se=Ie;if($!==0&&(Y=wr),le.bindFramebuffer(U.FRAMEBUFFER,Y)&&le.drawBuffers(A,Y),le.viewport(X),le.scissor(K),le.setScissorTest(se),Z){let Ee=P.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ee.__webglTexture,$)}else if(Ae){let Ee=W;for(let Oe=0;Oe<A.textures.length;Oe++){let He=P.get(A.textures[Oe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Oe,He.__webglTexture,$,Ee)}}else if(A!==null&&$!==0){let Ee=P.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ee.__webglTexture,$)}D=-1},this.readRenderTargetPixels=function(A,W,$,Y,Z,Ae,Ue,Ee=0){if(!(A&&A.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=P.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe){le.bindFramebuffer(U.FRAMEBUFFER,Oe);try{let He=A.textures[Ee],ot=He.format,it=He.type;if(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ee),!ve.textureFormatReadable(ot)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(it)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-Y&&$>=0&&$<=A.height-Z&&U.readPixels(W,$,Y,Z,G.convert(ot),G.convert(it),Ae)}finally{let He=L!==null?P.get(L).__webglFramebuffer:null;le.bindFramebuffer(U.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,W,$,Y,Z,Ae,Ue,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=P.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe)if(W>=0&&W<=A.width-Y&&$>=0&&$<=A.height-Z){le.bindFramebuffer(U.FRAMEBUFFER,Oe);let He=A.textures[Ee],ot=He.format,it=He.type;if(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ee),!ve.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,qe),U.bufferData(U.PIXEL_PACK_BUFFER,Ae.byteLength,U.STREAM_READ),U.readPixels(W,$,Y,Z,G.convert(ot),G.convert(it),0);let Et=L!==null?P.get(L).__webglFramebuffer:null;le.bindFramebuffer(U.FRAMEBUFFER,Et);let kt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Vp(U,kt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,qe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ae),U.deleteBuffer(qe),U.deleteSync(kt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,$=0){let Y=Math.pow(2,-$),Z=Math.floor(A.image.width*Y),Ae=Math.floor(A.image.height*Y),Ue=W!==null?W.x:0,Ee=W!==null?W.y:0;M.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,Ue,Ee,Z,Ae),le.unbindTexture()};let Hs=U.createFramebuffer(),za=U.createFramebuffer();this.copyTextureToTexture=function(A,W,$=null,Y=null,Z=0,Ae=0){let Ue,Ee,Oe,He,ot,it,qe,Et,kt,Tt=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if($!==null)Ue=$.max.x-$.min.x,Ee=$.max.y-$.min.y,Oe=$.isBox3?$.max.z-$.min.z:1,He=$.min.x,ot=$.min.y,it=$.isBox3?$.min.z:0;else{let Xt=Math.pow(2,-Z);Ue=Math.floor(Tt.width*Xt),Ee=Math.floor(Tt.height*Xt),A.isDataArrayTexture?Oe=Tt.depth:A.isData3DTexture?Oe=Math.floor(Tt.depth*Xt):Oe=1,He=0,ot=0,it=0}Y!==null?(qe=Y.x,Et=Y.y,kt=Y.z):(qe=0,Et=0,kt=0);let Mt=G.convert(W.format),Ht=G.convert(W.type),Fe;W.isData3DTexture?(M.setTexture3D(W,0),Fe=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(M.setTexture2DArray(W,0),Fe=U.TEXTURE_2D_ARRAY):(M.setTexture2D(W,0),Fe=U.TEXTURE_2D),le.activeTexture(U.TEXTURE0),le.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),le.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),le.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);let Mn=le.getParameter(U.UNPACK_ROW_LENGTH),vt=le.getParameter(U.UNPACK_IMAGE_HEIGHT),Sn=le.getParameter(U.UNPACK_SKIP_PIXELS),Gn=le.getParameter(U.UNPACK_SKIP_ROWS),Hn=le.getParameter(U.UNPACK_SKIP_IMAGES);le.pixelStorei(U.UNPACK_ROW_LENGTH,Tt.width),le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Tt.height),le.pixelStorei(U.UNPACK_SKIP_PIXELS,He),le.pixelStorei(U.UNPACK_SKIP_ROWS,ot),le.pixelStorei(U.UNPACK_SKIP_IMAGES,it);let ys=A.isDataArrayTexture||A.isData3DTexture,It=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let Xt=P.get(A),$n=P.get(W),Pt=P.get(Xt.__renderTarget),wn=P.get($n.__renderTarget);le.bindFramebuffer(U.READ_FRAMEBUFFER,Pt.__webglFramebuffer),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,wn.__webglFramebuffer);for(let _s=0;_s<Oe;_s++)ys&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,P.get(A).__webglTexture,Z,it+_s),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,P.get(W).__webglTexture,Ae,kt+_s)),U.blitFramebuffer(He,ot,Ue,Ee,qe,Et,Ue,Ee,U.DEPTH_BUFFER_BIT,U.NEAREST);le.bindFramebuffer(U.READ_FRAMEBUFFER,null),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||P.has(A)){let Xt=P.get(A),$n=P.get(W);le.bindFramebuffer(U.READ_FRAMEBUFFER,Hs),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,za);for(let Pt=0;Pt<Oe;Pt++)ys?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xt.__webglTexture,Z,it+Pt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xt.__webglTexture,Z),It?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$n.__webglTexture,Ae,kt+Pt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,$n.__webglTexture,Ae),Z!==0?U.blitFramebuffer(He,ot,Ue,Ee,qe,Et,Ue,Ee,U.COLOR_BUFFER_BIT,U.NEAREST):It?U.copyTexSubImage3D(Fe,Ae,qe,Et,kt+Pt,He,ot,Ue,Ee):U.copyTexSubImage2D(Fe,Ae,qe,Et,He,ot,Ue,Ee);le.bindFramebuffer(U.READ_FRAMEBUFFER,null),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else It?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Fe,Ae,qe,Et,kt,Ue,Ee,Oe,Mt,Ht,Tt.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(Fe,Ae,qe,Et,kt,Ue,Ee,Oe,Mt,Tt.data):U.texSubImage3D(Fe,Ae,qe,Et,kt,Ue,Ee,Oe,Mt,Ht,Tt):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ae,qe,Et,Ue,Ee,Mt,Ht,Tt.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ae,qe,Et,Tt.width,Tt.height,Mt,Tt.data):U.texSubImage2D(U.TEXTURE_2D,Ae,qe,Et,Ue,Ee,Mt,Ht,Tt);le.pixelStorei(U.UNPACK_ROW_LENGTH,Mn),le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vt),le.pixelStorei(U.UNPACK_SKIP_PIXELS,Sn),le.pixelStorei(U.UNPACK_SKIP_ROWS,Gn),le.pixelStorei(U.UNPACK_SKIP_IMAGES,Hn),Ae===0&&W.generateMipmaps&&U.generateMipmap(Fe),le.unbindTexture()},this.initRenderTarget=function(A){P.get(A).__webglFramebuffer===void 0&&M.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?M.setTextureCube(A,0):A.isData3DTexture?M.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?M.setTexture2DArray(A,0):M.setTexture2D(A,0),le.unbindTexture()},this.resetState=function(){N=0,O=0,L=null,le.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};function po(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,c=new tn,l=0;for(let h=0;h<r.length;++h){let d=r[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,d=[];for(let u=0;u<r.length;++u){let f=r[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=r[u].attributes.position.count}c.setIndex(d)}for(let h in s){let d=Mm(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][u]);let g=Mm(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function Mm(r){let e,t,n,i=-1,s=0;for(let l=0;l<r.length;++l){let h=r[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new jt(o,t,n),c=0;for(let l=0;l<r.length;++l){let h=r[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let v=h.getComponent(u,g);a.setComponent(u+d,g,v)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function ju(r,e){if(e===Tu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===lo||e===ba){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===lo)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function Sm(r){let e=new Map,t=new Map,n=r.clone();return wm(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function wm(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)wm(r.children[n],e.children[n],t)}var Xl=class extends Di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Yl(t,gt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Yl(t,gt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new pd(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=hs.extractUrlBase(e);o=hs.resolveURL(l,this.path)}else o=hs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new so(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Rm){try{o[gt.KHR_BINARY_GLTF]=new md(e)}catch(d){i&&i(d);return}s=JSON.parse(o[gt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Md(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case gt.KHR_MATERIALS_UNLIT:o[d]=new Qu;break;case gt.KHR_DRACO_MESH_COMPRESSION:o[d]=new gd(s,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:o[d]=new xd;break;case gt.KHR_MESH_QUANTIZATION:o[d]=new vd;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Nb(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function sn(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ju=class{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new ke(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ln);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new lr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new cr(h),l.distance=d;break;case"spot":l=new ar(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Vi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Qu=class{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return an}extendParams(e,t,n){let i=[];e.color=new ke(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ln),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Vt))}return Promise.all(i)}},ed=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},td=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return sn(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new lt(s,s)}return Promise.all(i)}},nd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return sn(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},id=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return sn(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},sd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){return sn(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Ln)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Vt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},rd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return sn(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},od=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){return sn(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(s[0],s[1],s[2],Ln),Promise.all(i)}},ad=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){return sn(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},cd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return sn(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(s[0],s[1],s[2],Ln),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Vt)),Promise.all(i)}},ld=class{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){return sn(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},hd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return sn(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},ud=class{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},dd=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},fd=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Yl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}},pd=class{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==ti.TRIANGLES&&l.mode!==ti.TRIANGLE_STRIP&&l.mode!==ti.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(let g of d){let v=new Ke,m=new V,x=new yn,p=new V(1,1,1),y=new Ii(g.geometry,g.material,u);for(let b=0;b<u;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,b),c.SCALE&&p.fromBufferAttribute(c.SCALE,b),y.setMatrixAt(b,v.compose(m,x,p));for(let b in c)if(b==="_COLOR_0"){let T=c[b];y.instanceColor=new Ls(T.array,T.itemSize,T.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);qt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Rm="glTF",Aa=12,Tm={JSON:1313821514,BIN:5130562},md=class{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Aa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Rm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Aa,s=new DataView(e,Aa),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===Tm.JSON){let l=new Uint8Array(e,Aa+o,a);this.content=n.decode(l)}else if(c===Tm.BIN){let l=Aa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let d=_d[h]||h.toLowerCase();a[d]=o[h]}for(let h in e.attributes){let d=_d[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],f=mo[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let v=f.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}d(f)},a,l,Ln,u)})})}},xd=class{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},vd=class{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}},jl=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,g=e*l,v=g-l,m=-2*f+3*u,x=f-u,p=1-m,y=x-u+d;for(let b=0;b!==a;b++){let T=o[v+b+a],w=o[v+b+c]*h,I=o[g+b+a],_=o[g+b]*h;s[b]=p*T+y*w+m*I+x*_}return s}},Fb=new yn,yd=class extends jl{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Fb.fromArray(s).normalize().toArray(s),s}},ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},mo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Am={9728:Qt,9729:en,9984:Qc,9985:oo,9986:fr,9987:fi},Em={33071:Qn,33648:qr,10497:Ps},Zu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_d={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Db={CUBICSPLINE:void 0,LINEAR:nr,STEP:tr},Ku={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Bb(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ot({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ui})),r.DefaultMaterial}function gr(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ub(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):r.attributes.position;o.push(u)}if(i){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):r.attributes.normal;a.push(u)}if(s){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):r.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function Ob(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zb(r){let e,t=r.extensions&&r.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$u(t.attributes):e=r.indices+":"+$u(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+$u(r.targets[n]);return e}function $u(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function bd(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function kb(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Vb=new Ke,Md=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Nb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new ca(this.options.manager):this.textureLoader=new da(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new so(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return gr(s,a,i),Vi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(hs.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Zu[i.type],a=mo[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new jt(l,o,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=Zu[i.type],l=mo[i.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,m;if(f&&f!==d){let x=Math.floor(u/f),p="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count,y=t.cache.get(p);y||(v=new l(a,x*f,i.count*f/h),y=new $r(v,f/h),t.cache.add(p,y)),m=new Jr(y,c,u%f/h,g)}else a===null?v=new l(i.count*c):v=new l(a,u,i.count*c),m=new jt(v,c,g);if(i.sparse!==void 0){let x=Zu.SCALAR,p=mo[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,T=new p(o[1],y,i.sparse.count*x),w=new l(o[2],b,i.sparse.count*c);a!==null&&(m=new jt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,_=T.length;I<_;I++){let S=T[I];if(m.setX(S,w[I*c]),c>=2&&m.setY(S,w[I*c+1]),c>=3&&m.setZ(S,w[I*c+2]),c>=4&&m.setW(S,w[I*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(s.samplers||{})[o.sampler]||{};return h.magFilter=Am[u.magFilter]||en,h.minFilter=Am[u.minFilter]||fi,h.wrapS=Em[u.wrapS]||Ps,h.wrapT=Em[u.wrapT]||Ps,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qt&&h.minFilter!==en,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let u=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(u),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(v){let m=new hn(v);m.needsUpdate=!0,u(m)}),t.load(hs.resolveURL(d,s.path),g,void 0,f)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),Vi(d,o),d.userData.mimeType=o.mimeType||kb(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[gt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new io,Fn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new no,Fn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ot}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[gt.KHR_MATERIALS_UNLIT]){let d=i[gt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,s,t))}else{let d=s.pbrMetallicRoughness||{};if(a.color=new ke(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Ln),a.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,Vt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=nn);let h=s.alphaMode||Ku.OPAQUE;if(h===Ku.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ku.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==an&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new lt(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==an&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==an){let d=s.emissiveFactor;a.emissive=new ke().setRGB(d[0],d[1],d[2],Ln)}return s.emissiveTexture!==void 0&&o!==an&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Vt)),Promise.all(l).then(function(){let d=new o(a);return s.name&&(d.name=s.name),Vi(d,s),t.associations.set(d,{materials:e}),s.extensions&&gr(i,d,s),d})}createUniqueName(e){let t=Ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Cm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=zb(l),d=i[h];if(d)o.push(d.promise);else{let u;l.extensions&&l.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=Cm(new tn,l,t),i[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Bb(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,g=h.length;f<g;f++){let v=h[f],m=o[f],x,p=l[f];if(m.mode===ti.TRIANGLES||m.mode===ti.TRIANGLE_STRIP||m.mode===ti.TRIANGLE_FAN||m.mode===void 0)x=s.isSkinnedMesh===!0?new $o(v,p):new st(v,p),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),m.mode===ti.TRIANGLE_STRIP?x.geometry=ju(x.geometry,ba):m.mode===ti.TRIANGLE_FAN&&(x.geometry=ju(x.geometry,lo));else if(m.mode===ti.LINES)x=new Qo(v,p);else if(m.mode===ti.LINE_STRIP)x=new rr(v,p);else if(m.mode===ti.LINE_LOOP)x=new ea(v,p);else if(m.mode===ti.POINTS)x=new ta(v,p);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&Ob(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),Vi(x,s),m.extensions&&gr(i,x,m),t.assignFinalMaterial(x),d.push(x)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&gr(i,d[0],s),d[0];let u=new bt;s.extensions&&gr(i,u,s),t.associations.set(u,{meshes:e});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new vn(ht.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ei(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let d=o[l];if(d){a.push(d);let u=new Ke;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Jo(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){let f=i.channels[d],g=i.samplers[f.sampler],v=f.target,m=v.node,x=i.parameters!==void 0?i.parameters[g.input]:g.input,p=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",p)),l.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],g=d[2],v=d[3],m=d[4],x=[];for(let y=0,b=u.length;y<b;y++){let T=u[y],w=f[y],I=g[y],_=v[y],S=m[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,w,I,_,S);if(R)for(let C=0;C<R.length;C++)x.push(R[C])}let p=new aa(s,void 0,x);return Vi(p,i),p})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,Vb)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,g=d[0];h.pivot=new V().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new Qr:l.length>1?h=new bt:l.length===1?h=l[0]:h=new qt,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(s.name&&(h.userData.name=s.name,h.name=o),Vi(h,s),s.extensions&&gr(n,h,s),s.matrix!==void 0){let d=new Ke;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new bt;n.name&&(s.name=i.createUniqueName(n.name)),Vi(s,n),n.extensions&&gr(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,d=c.length;h<d;h++){let u=c[h];u.parent!==null?s.add(Sm(u)):s.add(u)}let l=h=>{let d=new Map;for(let[u,f]of i.associations)(u instanceof Fn||u instanceof hn)&&d.set(u,f);return h.traverse(u=>{let f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Us[s.path]===Us.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let h;switch(Us[s.path]){case Us.weights:h=Li;break;case Us.rotation:h=Ni;break;case Us.translation:case Us.scale:h=Fi;break;default:n.itemSize===1?h=Li:h=Fi;break}let d=i.interpolation!==void 0?Db[i.interpolation]:nr,u=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let v=new h(c[f]+"."+Us[s.path],t.array,u,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=bd(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ni?yd:jl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Gb(r,e,t){let n=e.attributes,i=new un;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new V(c[0],c[1],c[2]),new V(l[0],l[1],l[2])),a.normalized){let h=bd(mo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new V,c=new V;for(let l=0,h=s.length;l<h;l++){let d=s[l];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){let v=bd(mo[u.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new Un;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Cm(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(let o in n){let a=_d[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return pt.workingColorSpace!==Ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),Vi(r,e),Gb(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ub(r,e.targets,t):r})}var zs=class r{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){let e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){let e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){let t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new E);let t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new E);let n=this.elements,i=e.x,s=e.y,o=e.z;return t.x=n[0]*i+n[1]*s+n[2]*o,t.y=n[3]*i+n[4]*s+n[5]*o,t.z=n[6]*i+n[7]*s+n[8]*o,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(e,t){t===void 0&&(t=new r);let n=this.elements,i=e.elements,s=t.elements,o=n[0],a=n[1],c=n[2],l=n[3],h=n[4],d=n[5],u=n[6],f=n[7],g=n[8],v=i[0],m=i[1],x=i[2],p=i[3],y=i[4],b=i[5],T=i[6],w=i[7],I=i[8];return s[0]=o*v+a*p+c*T,s[1]=o*m+a*y+c*w,s[2]=o*x+a*b+c*I,s[3]=l*v+h*p+d*T,s[4]=l*m+h*y+d*w,s[5]=l*x+h*b+d*I,s[6]=u*v+f*p+g*T,s[7]=u*m+f*y+g*w,s[8]=u*x+f*b+g*I,t}scale(e,t){t===void 0&&(t=new r);let n=this.elements,i=t.elements;for(let s=0;s!==3;s++)i[3*s+0]=e.x*n[3*s+0],i[3*s+1]=e.y*n[3*s+1],i[3*s+2]=e.z*n[3*s+2];return t}solve(e,t){t===void 0&&(t=new E);let n=3,i=4,s=[],o,a;for(o=0;o<n*i;o++)s.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)s[o+i*a]=this.elements[o+3*a];s[3]=e.x,s[7]=e.y,s[11]=e.z;let c=3,l=c,h,d=4,u;do{if(o=l-c,s[o+i*o]===0){for(a=o+1;a<l;a++)if(s[o+i*a]!==0){h=d;do u=d-h,s[u+i*o]+=s[u+i*a];while(--h);break}}if(s[o+i*o]!==0)for(a=o+1;a<l;a++){let f=s[o+i*a]/s[o+i*o];h=d;do u=d-h,s[u+i*a]=u<=o?0:s[u+i*a]-s[u+i*o]*f;while(--h)}}while(--c);if(t.z=s[2*i+3]/s[2*i+2],t.y=(s[1*i+3]-s[1*i+2]*t.z)/s[1*i+1],t.x=(s[0*i+3]-s[0*i+2]*t.z-s[0*i+1]*t.y)/s[0*i+0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,n){if(n===void 0)return this.elements[t+3*e];this.elements[t+3*e]=n}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e="";for(let n=0;n<9;n++)e+=this.elements[n]+",";return e}reverse(e){e===void 0&&(e=new r);let t=3,n=6,i=Hb,s,o;for(s=0;s<3;s++)for(o=0;o<3;o++)i[s+n*o]=this.elements[s+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,c=a,l,h=n,d;do{if(s=c-a,i[s+n*s]===0){for(o=s+1;o<c;o++)if(i[s+n*o]!==0){l=h;do d=h-l,i[d+n*s]+=i[d+n*o];while(--l);break}}if(i[s+n*s]!==0)for(o=s+1;o<c;o++){let u=i[s+n*o]/i[s+n*s];l=h;do d=h-l,i[d+n*o]=d<=s?0:i[d+n*o]-i[d+n*s]*u;while(--l)}}while(--a);s=2;do{o=s-1;do{let u=i[s+n*o]/i[s+n*s];l=n;do d=n-l,i[d+n*o]=i[d+n*o]-i[d+n*s]*u;while(--l)}while(o--)}while(--s);s=2;do{let u=1/i[s+n*s];l=n;do d=n-l,i[d+n*s]=i[d+n*s]*u;while(--l)}while(s--);s=2;do{o=2;do{if(d=i[t+o+n*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;e.e(s,o,d)}while(o--)}while(s--);return e}setRotationFromQuaternion(e){let t=e.x,n=e.y,i=e.z,s=e.w,o=t+t,a=n+n,c=i+i,l=t*o,h=t*a,d=t*c,u=n*a,f=n*c,g=i*c,v=s*o,m=s*a,x=s*c,p=this.elements;return p[0]=1-(u+g),p[1]=h-x,p[2]=d+m,p[3]=h+x,p[4]=1-(l+g),p[5]=f-v,p[6]=d-m,p[7]=f+v,p[8]=1-(l+u),this}transpose(e){e===void 0&&(e=new r);let t=this.elements,n=e.elements,i;return n[0]=t[0],n[4]=t[4],n[8]=t[8],i=t[1],n[1]=t[3],n[3]=i,i=t[2],n[2]=t[6],n[6]=i,i=t[5],n[5]=t[7],n[7]=i,e}},Hb=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],E=class r{constructor(e,t,n){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),this.x=e,this.y=t,this.z=n}cross(e,t){t===void 0&&(t=new r);let n=e.x,i=e.y,s=e.z,o=this.x,a=this.y,c=this.z;return t.x=a*s-c*i,t.y=c*n-o*s,t.z=o*i-a*n,t}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(e,t){if(t)t.x=e.x+this.x,t.y=e.y+this.y,t.z=e.z+this.z;else return new r(this.x+e.x,this.y+e.y,this.z+e.z)}vsub(e,t){if(t)t.x=this.x-e.x,t.y=this.y-e.y,t.z=this.z-e.z;else return new r(this.x-e.x,this.y-e.y,this.z-e.z)}crossmat(){return new zs([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let e=this.x,t=this.y,n=this.z,i=Math.sqrt(e*e+t*t+n*n);if(i>0){let s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(e){e===void 0&&(e=new r);let t=this.x,n=this.y,i=this.z,s=Math.sqrt(t*t+n*n+i*i);return s>0?(s=1/s,e.x=t*s,e.y=n*s,e.z=i*s):(e.x=1,e.y=0,e.z=0),e}length(){let e=this.x,t=this.y,n=this.z;return Math.sqrt(e*e+t*t+n*n)}lengthSquared(){return this.dot(this)}distanceTo(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z;return Math.sqrt((s-t)*(s-t)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z;return(s-t)*(s-t)+(o-n)*(o-n)+(a-i)*(a-i)}scale(e,t){t===void 0&&(t=new r);let n=this.x,i=this.y,s=this.z;return t.x=e*n,t.y=e*i,t.z=e*s,t}vmul(e,t){return t===void 0&&(t=new r),t.x=e.x*this.x,t.y=e.y*this.y,t.z=e.z*this.z,t}addScaledVector(e,t,n){return n===void 0&&(n=new r),n.x=this.x+e*t.x,n.y=this.y+e*t.y,n.z=this.z+e*t.z,n}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(e){return e===void 0&&(e=new r),e.x=-this.x,e.y=-this.y,e.z=-this.z,e}tangents(e,t){let n=this.length();if(n>0){let i=Wb,s=1/n;i.set(this.x*s,this.y*s,this.z*s);let o=qb;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,e)):(o.set(0,1,0),i.cross(o,e)),i.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,n){let i=this.x,s=this.y,o=this.z;n.x=i+(e.x-i)*t,n.y=s+(e.y-s)*t,n.z=o+(e.z-o)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate(Im),Im.almostEquals(e,t)}clone(){return new r(this.x,this.y,this.z)}};E.ZERO=new E(0,0,0);E.UNIT_X=new E(1,0,0);E.UNIT_Y=new E(0,1,0);E.UNIT_Z=new E(0,0,1);var Wb=new E,qb=new E,Im=new E,Kn=class r{constructor(e){e===void 0&&(e={}),this.lowerBound=new E,this.upperBound=new E,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,n,i){let s=this.lowerBound,o=this.upperBound,a=n;s.copy(e[0]),a&&a.vmult(s,s),o.copy(s);for(let c=1;c<e.length;c++){let l=e[c];a&&(a.vmult(l,Pm),l=Pm),l.x>o.x&&(o.x=l.x),l.x<s.x&&(s.x=l.x),l.y>o.y&&(o.y=l.y),l.y<s.y&&(s.y=l.y),l.z>o.z&&(o.z=l.z),l.z<s.z&&(s.z=l.z)}return t&&(t.vadd(s,s),t.vadd(o,o)),i&&(s.x-=i,s.y-=i,s.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new r().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){let t=this.lowerBound,n=this.upperBound,i=e.lowerBound,s=e.upperBound,o=i.x<=n.x&&n.x<=s.x||t.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||t.y<=s.y&&s.y<=n.y,c=i.z<=n.z&&n.z<=s.z||t.z<=s.z&&s.z<=n.z;return o&&a&&c}volume(){let e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){let t=this.lowerBound,n=this.upperBound,i=e.lowerBound,s=e.upperBound;return t.x<=i.x&&n.x>=s.x&&t.y<=i.y&&n.y>=s.y&&t.z<=i.z&&n.z>=s.z}getCorners(e,t,n,i,s,o,a,c){let l=this.lowerBound,h=this.upperBound;e.copy(l),t.set(h.x,l.y,l.z),n.set(h.x,h.y,l.z),i.set(l.x,h.y,h.z),s.set(h.x,l.y,h.z),o.set(l.x,h.y,l.z),a.set(l.x,l.y,h.z),c.copy(h)}toLocalFrame(e,t){let n=Lm,i=n[0],s=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],d=n[7];this.getCorners(i,s,o,a,c,l,h,d);for(let u=0;u!==8;u++){let f=n[u];e.pointToLocal(f,f)}return t.setFromPoints(n)}toWorldFrame(e,t){let n=Lm,i=n[0],s=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],d=n[7];this.getCorners(i,s,o,a,c,l,h,d);for(let u=0;u!==8;u++){let f=n[u];e.pointToWorld(f,f)}return t.setFromPoints(n)}overlapsRay(e){let{direction:t,from:n}=e,i=1/t.x,s=1/t.y,o=1/t.z,a=(this.lowerBound.x-n.x)*i,c=(this.upperBound.x-n.x)*i,l=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,d=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,c),Math.min(l,h)),Math.min(d,u)),g=Math.min(Math.min(Math.max(a,c),Math.max(l,h)),Math.max(d,u));return!(g<0||f>g)}},Pm=new E,Lm=[new E,new E,new E,new E,new E,new E,new E,new E],eh=class{constructor(){this.matrix=[]}get(e,t){let{index:n}=e,{index:i}=t;if(i>n){let s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(e,t,n){let{index:i}=e,{index:s}=t;if(s>i){let o=s;s=i,i=o}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}},th=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[e]!==void 0&&n[e].includes(t))}hasAnyEventListener(e){return this._listeners===void 0?!1:this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;let n=this._listeners;if(n[e]===void 0)return this;let i=n[e].indexOf(t);return i!==-1&&n[e].splice(i,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;let n=this._listeners[e.type];if(n!==void 0){e.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,e)}return this}},Bn=class r{constructor(e,t,n,i){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=e,this.y=t,this.z=n,this.w=i}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){let n=Math.sin(t*.5);return this.x=e.x*n,this.y=e.y*n,this.z=e.z*n,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new E),this.normalize();let t=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/n,e.y=this.y/n,e.z=this.z/n),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){let n=Xb,i=Yb;e.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=e.cross(t);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(e,t){t===void 0&&(t=new r);let n=this.x,i=this.y,s=this.z,o=this.w,a=e.x,c=e.y,l=e.z,h=e.w;return t.x=n*h+o*a+i*l-s*c,t.y=i*h+o*c+s*a-n*l,t.z=s*h+o*l+n*c-i*a,t.w=o*h-n*a-i*c-s*l,t}inverse(e){e===void 0&&(e=new r);let t=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(e);let o=1/(t*t+n*n+i*i+s*s);return e.x*=o,e.y*=o,e.z*=o,e.w*=o,e}conjugate(e){return e===void 0&&(e=new r),e.x=-this.x,e.y=-this.y,e.z=-this.z,e.w=this.w,e}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){let e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new E);let n=e.x,i=e.y,s=e.z,o=this.x,a=this.y,c=this.z,l=this.w,h=l*n+a*s-c*i,d=l*i+c*n-o*s,u=l*s+o*i-a*n,f=-o*n-a*i-c*s;return t.x=h*l+f*-o+d*-c-u*-a,t.y=d*l+f*-a+u*-o-h*-c,t.z=u*l+f*-c+h*-a-d*-o,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t="YZX");let n,i,s,o=this.x,a=this.y,c=this.z,l=this.w;switch(t){case"YZX":let h=o*a+c*l;if(h>.499&&(n=2*Math.atan2(o,l),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(o,l),i=-Math.PI/2,s=0),n===void 0){let d=o*o,u=a*a,f=c*c;n=Math.atan2(2*a*l-2*o*c,1-2*u-2*f),i=Math.asin(2*h),s=Math.atan2(2*o*l-2*a*c,1-2*d-2*f)}break;default:throw new Error(`Euler order ${t} not supported yet.`)}e.y=n,e.z=i,e.x=s}setFromEuler(e,t,n,i){i===void 0&&(i="XYZ");let s=Math.cos(e/2),o=Math.cos(t/2),a=Math.cos(n/2),c=Math.sin(e/2),l=Math.sin(t/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=c*o*a+s*l*h,this.y=s*l*a-c*o*h,this.z=s*o*h+c*l*a,this.w=s*o*a-c*l*h):i==="YXZ"?(this.x=c*o*a+s*l*h,this.y=s*l*a-c*o*h,this.z=s*o*h-c*l*a,this.w=s*o*a+c*l*h):i==="ZXY"?(this.x=c*o*a-s*l*h,this.y=s*l*a+c*o*h,this.z=s*o*h+c*l*a,this.w=s*o*a-c*l*h):i==="ZYX"?(this.x=c*o*a-s*l*h,this.y=s*l*a+c*o*h,this.z=s*o*h-c*l*a,this.w=s*o*a+c*l*h):i==="YZX"?(this.x=c*o*a+s*l*h,this.y=s*l*a+c*o*h,this.z=s*o*h-c*l*a,this.w=s*o*a-c*l*h):i==="XZY"&&(this.x=c*o*a-s*l*h,this.y=s*l*a-c*o*h,this.z=s*o*h+c*l*a,this.w=s*o*a+c*l*h),this}clone(){return new r(this.x,this.y,this.z,this.w)}slerp(e,t,n){n===void 0&&(n=new r);let i=this.x,s=this.y,o=this.z,a=this.w,c=e.x,l=e.y,h=e.z,d=e.w,u,f,g,v,m;return f=i*c+s*l+o*h+a*d,f<0&&(f=-f,c=-c,l=-l,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),g=Math.sin(u),v=Math.sin((1-t)*u)/g,m=Math.sin(t*u)/g):(v=1-t,m=t),n.x=v*i+m*c,n.y=v*s+m*l,n.z=v*o+m*h,n.w=v*a+m*d,n}integrate(e,t,n,i){i===void 0&&(i=new r);let s=e.x*n.x,o=e.y*n.y,a=e.z*n.z,c=this.x,l=this.y,h=this.z,d=this.w,u=t*.5;return i.x+=u*(s*d+o*h-a*l),i.y+=u*(o*d+a*c-s*h),i.z+=u*(a*d+s*l-o*c),i.w+=u*(-s*c-o*l-a*h),i}},Xb=new E,Yb=new E,jb={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Ve=class r{constructor(e){e===void 0&&(e={}),this.id=r.idCounter++,this.type=e.type||0,this.boundingSphereRadius=0,this.collisionResponse=e.collisionResponse?e.collisionResponse:!0,this.collisionFilterGroup=e.collisionFilterGroup!==void 0?e.collisionFilterGroup:1,this.collisionFilterMask=e.collisionFilterMask!==void 0?e.collisionFilterMask:-1,this.material=e.material?e.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Ve.idCounter=0;Ve.types=jb;var Nt=class r{constructor(e){e===void 0&&(e={}),this.position=new E,this.quaternion=new Bn,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(e,t){return r.pointToLocalFrame(this.position,this.quaternion,e,t)}pointToWorld(e,t){return r.pointToWorldFrame(this.position,this.quaternion,e,t)}vectorToWorldFrame(e,t){return t===void 0&&(t=new E),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,n,i){return i===void 0&&(i=new E),n.vsub(e,i),t.conjugate(Nm),Nm.vmult(i,i),i}static pointToWorldFrame(e,t,n,i){return i===void 0&&(i=new E),t.vmult(n,i),i.vadd(e,i),i}static vectorToWorldFrame(e,t,n){return n===void 0&&(n=new E),e.vmult(t,n),n}static vectorToLocalFrame(e,t,n,i){return i===void 0&&(i=new E),t.w*=-1,t.vmult(n,i),t.w*=-1,i}},Nm=new Bn,nh=class r extends Ve{constructor(e){e===void 0&&(e={});let{vertices:t=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:o}=e;super({type:Ve.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let e=this.faces,t=this.vertices,n=this.uniqueEdges;n.length=0;let i=new E;for(let s=0;s!==e.length;s++){let o=e[s],a=o.length;for(let c=0;c!==a;c++){let l=(c+1)%a;t[o[c]].vsub(t[o[l]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let i=0;i<this.faces[e].length;i++)if(!this.vertices[this.faces[e][i]])throw new Error(`Vertex ${this.faces[e][i]} not found!`);let t=this.faceNormals[e]||new E;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;let n=this.vertices[this.faces[e][0]];if(t.dot(n)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[e].length;i++)console.warn(`.vertices[${this.faces[e][i]}] = Vec3(${this.vertices[this.faces[e][i]].toString()})`)}}}getFaceNormal(e,t){let n=this.faces[e],i=this.vertices[n[0]],s=this.vertices[n[1]],o=this.vertices[n[2]];r.computeNormal(i,s,o,t)}static computeNormal(e,t,n,i){let s=new E,o=new E;t.vsub(e,o),n.vsub(t,s),s.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(e,t,n,i,s,o,a,c,l){let h=new E,d=-1,u=-Number.MAX_VALUE;for(let g=0;g<n.faces.length;g++){h.copy(n.faceNormals[g]),s.vmult(h,h);let v=h.dot(o);v>u&&(u=v,d=g)}let f=[];for(let g=0;g<n.faces[d].length;g++){let v=n.vertices[n.faces[d][g]],m=new E;m.copy(v),s.vmult(m,m),i.vadd(m,m),f.push(m)}d>=0&&this.clipFaceAgainstHull(o,e,t,f,a,c,l)}findSeparatingAxis(e,t,n,i,s,o,a,c){let l=new E,h=new E,d=new E,u=new E,f=new E,g=new E,v=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let x=0;x!==m.uniqueAxes.length;x++){n.vmult(m.uniqueAxes[x],l);let p=m.testSepAxis(l,e,t,n,i,s);if(p===!1)return!1;p<v&&(v=p,o.copy(l))}else{let x=a?a.length:m.faces.length;for(let p=0;p<x;p++){let y=a?a[p]:p;l.copy(m.faceNormals[y]),n.vmult(l,l);let b=m.testSepAxis(l,e,t,n,i,s);if(b===!1)return!1;b<v&&(v=b,o.copy(l))}}if(e.uniqueAxes)for(let x=0;x!==e.uniqueAxes.length;x++){s.vmult(e.uniqueAxes[x],h);let p=m.testSepAxis(h,e,t,n,i,s);if(p===!1)return!1;p<v&&(v=p,o.copy(h))}else{let x=c?c.length:e.faces.length;for(let p=0;p<x;p++){let y=c?c[p]:p;h.copy(e.faceNormals[y]),s.vmult(h,h);let b=m.testSepAxis(h,e,t,n,i,s);if(b===!1)return!1;b<v&&(v=b,o.copy(h))}}for(let x=0;x!==m.uniqueEdges.length;x++){n.vmult(m.uniqueEdges[x],u);for(let p=0;p!==e.uniqueEdges.length;p++)if(s.vmult(e.uniqueEdges[p],f),u.cross(f,g),!g.almostZero()){g.normalize();let y=m.testSepAxis(g,e,t,n,i,s);if(y===!1)return!1;y<v&&(v=y,o.copy(g))}}return i.vsub(t,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(e,t,n,i,s,o){let a=this;r.project(a,e,n,i,Sd),r.project(t,e,s,o,wd);let c=Sd[0],l=Sd[1],h=wd[0],d=wd[1];if(c<d||h<l)return!1;let u=c-d,f=h-l;return u<f?u:f}calculateLocalInertia(e,t){let n=new E,i=new E;this.computeLocalAABB(i,n);let s=n.x-i.x,o=n.y-i.y,a=n.z-i.z;t.x=1/12*e*(2*o*2*o+2*a*2*a),t.y=1/12*e*(2*s*2*s+2*a*2*a),t.z=1/12*e*(2*o*2*o+2*s*2*s)}getPlaneConstantOfFace(e){let t=this.faces[e],n=this.faceNormals[e],i=this.vertices[t[0]];return-n.dot(i)}clipFaceAgainstHull(e,t,n,i,s,o,a){let c=new E,l=new E,h=new E,d=new E,u=new E,f=new E,g=new E,v=new E,m=this,x=[],p=i,y=x,b=-1,T=Number.MAX_VALUE;for(let R=0;R<m.faces.length;R++){c.copy(m.faceNormals[R]),n.vmult(c,c);let C=c.dot(e);C<T&&(T=C,b=R)}if(b<0)return;let w=m.faces[b];w.connectedFaces=[];for(let R=0;R<m.faces.length;R++)for(let C=0;C<m.faces[R].length;C++)w.indexOf(m.faces[R][C])!==-1&&R!==b&&w.connectedFaces.indexOf(R)===-1&&w.connectedFaces.push(R);let I=w.length;for(let R=0;R<I;R++){let C=m.vertices[w[R]],F=m.vertices[w[(R+1)%I]];C.vsub(F,l),h.copy(l),n.vmult(h,h),t.vadd(h,h),d.copy(this.faceNormals[b]),n.vmult(d,d),t.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(C),n.vmult(f,f),t.vadd(f,f);let N=w.connectedFaces[R];g.copy(this.faceNormals[N]);let O=this.getPlaneConstantOfFace(N);v.copy(g),n.vmult(v,v);let L=O-v.dot(t);for(this.clipFaceAgainstPlane(p,y,v,L);p.length;)p.shift();for(;y.length;)p.push(y.shift())}g.copy(this.faceNormals[b]);let _=this.getPlaneConstantOfFace(b);v.copy(g),n.vmult(v,v);let S=_-v.dot(t);for(let R=0;R<p.length;R++){let C=v.dot(p[R])+S;if(C<=s&&(console.log(`clamped: depth=${C} to minDist=${s}`),C=s),C<=o){let F=p[R];if(C<=1e-6){let N={point:F,normal:v,depth:C};a.push(N)}}}}clipFaceAgainstPlane(e,t,n,i){let s,o,a=e.length;if(a<2)return t;let c=e[e.length-1],l=e[0];s=n.dot(c)+i;for(let h=0;h<a;h++){if(l=e[h],o=n.dot(l)+i,s<0)if(o<0){let d=new E;d.copy(l),t.push(d)}else{let d=new E;c.lerp(l,s/(s-o),d),t.push(d)}else if(o<0){let d=new E;c.lerp(l,s/(s-o),d),t.push(d),t.push(l)}c=l,s=o}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new E);let n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)t.vmult(n[s],i[s]),e.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){let n=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let s=n[i];s.x<e.x?e.x=s.x:s.x>t.x&&(t.x=s.x),s.y<e.y?e.y=s.y:s.y>t.y&&(t.y=s.y),s.z<e.z?e.z=s.z:s.z>t.z&&(t.z=s.z)}}computeWorldFaceNormals(e){let t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new E);let n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==t;s++)e.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0,t=this.vertices;for(let n=0;n!==t.length;n++){let i=t[n].lengthSquared();i>e&&(e=i)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,n,i){let s=this.vertices,o,a,c,l,h,d,u=new E;for(let f=0;f<s.length;f++){u.copy(s[f]),t.vmult(u,u),e.vadd(u,u);let g=u;(o===void 0||g.x<o)&&(o=g.x),(l===void 0||g.x>l)&&(l=g.x),(a===void 0||g.y<a)&&(a=g.y),(h===void 0||g.y>h)&&(h=g.y),(c===void 0||g.z<c)&&(c=g.z),(d===void 0||g.z>d)&&(d=g.z)}n.set(o,a,c),i.set(l,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new E);let t=this.vertices;for(let n=0;n<t.length;n++)e.vadd(t[n],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){let n=this.vertices.length,i=this.vertices;if(t){for(let s=0;s<n;s++){let o=i[s];t.vmult(o,o)}for(let s=0;s<this.faceNormals.length;s++){let o=this.faceNormals[s];t.vmult(o,o)}}if(e)for(let s=0;s<n;s++){let o=i[s];o.vadd(e,o)}}pointIsInside(e){let t=this.vertices,n=this.faces,i=this.faceNormals,s=null,o=new E;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let c=i[a],l=t[n[a][0]],h=new E;e.vsub(l,h);let d=c.dot(h),u=new E;o.vsub(l,u);let f=c.dot(u);if(d<0&&f>0||d>0&&f<0)return!1}return s?1:-1}static project(e,t,n,i,s){let o=e.vertices.length,a=Kb,c=0,l=0,h=$b,d=e.vertices;h.setZero(),Nt.vectorToLocalFrame(n,i,t,a),Nt.pointToLocalFrame(n,i,h,h);let u=h.dot(a);l=c=d[0].dot(a);for(let f=1;f<o;f++){let g=d[f].dot(a);g>c&&(c=g),g<l&&(l=g)}if(l-=u,c-=u,l>c){let f=l;l=c,c=f}s[0]=c,s[1]=l}},Sd=[],wd=[],Zb=new E,Kb=new E,$b=new E,qi=class r extends Ve{constructor(e){super({type:Ve.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let e=this.halfExtents.x,t=this.halfExtents.y,n=this.halfExtents.z,i=E,s=[new i(-e,-t,-n),new i(e,-t,-n),new i(e,t,-n),new i(-e,t,-n),new i(-e,-t,n),new i(e,-t,n),new i(e,t,n),new i(-e,t,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],c=new nh({vertices:s,faces:o,axes:a});this.convexPolyhedronRepresentation=c,c.material=this.material}calculateLocalInertia(e,t){return t===void 0&&(t=new E),r.calculateInertia(this.halfExtents,e,t),t}static calculateInertia(e,t,n){let i=e;n.x=1/12*t*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*t*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*t*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(e,t){let n=e,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),t!==void 0)for(let s=0;s!==n.length;s++)t.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,n){let i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<s.length;o++)Os.set(s[o][0],s[o][1],s[o][2]),t.vmult(Os,Os),e.vadd(Os,Os),n(Os.x,Os.y,Os.z)}calculateWorldAABB(e,t,n,i){let s=this.halfExtents;Gi[0].set(s.x,s.y,s.z),Gi[1].set(-s.x,s.y,s.z),Gi[2].set(-s.x,-s.y,s.z),Gi[3].set(-s.x,-s.y,-s.z),Gi[4].set(s.x,-s.y,-s.z),Gi[5].set(s.x,s.y,-s.z),Gi[6].set(-s.x,s.y,-s.z),Gi[7].set(s.x,-s.y,s.z);let o=Gi[0];t.vmult(o,o),e.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let c=Gi[a];t.vmult(c,c),e.vadd(c,c);let l=c.x,h=c.y,d=c.z;l>i.x&&(i.x=l),h>i.y&&(i.y=h),d>i.z&&(i.z=d),l<n.x&&(n.x=l),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}},Os=new E,Gi=[new E,new E,new E,new E,new E,new E,new E,new E],Od={DYNAMIC:1,STATIC:2,KINEMATIC:4},zd={AWAKE:0,SLEEPY:1,SLEEPING:2},rt=class r extends th{constructor(e){e===void 0&&(e={}),super(),this.id=r.idCounter++,this.index=-1,this.world=null,this.vlambda=new E,this.collisionFilterGroup=typeof e.collisionFilterGroup=="number"?e.collisionFilterGroup:1,this.collisionFilterMask=typeof e.collisionFilterMask=="number"?e.collisionFilterMask:-1,this.collisionResponse=typeof e.collisionResponse=="boolean"?e.collisionResponse:!0,this.position=new E,this.previousPosition=new E,this.interpolatedPosition=new E,this.initPosition=new E,e.position&&(this.position.copy(e.position),this.previousPosition.copy(e.position),this.interpolatedPosition.copy(e.position),this.initPosition.copy(e.position)),this.velocity=new E,e.velocity&&this.velocity.copy(e.velocity),this.initVelocity=new E,this.force=new E;let t=typeof e.mass=="number"?e.mass:0;this.mass=t,this.invMass=t>0?1/t:0,this.material=e.material||null,this.linearDamping=typeof e.linearDamping=="number"?e.linearDamping:.01,this.type=t<=0?r.STATIC:r.DYNAMIC,typeof e.type==typeof r.STATIC&&(this.type=e.type),this.allowSleep=typeof e.allowSleep<"u"?e.allowSleep:!0,this.sleepState=r.AWAKE,this.sleepSpeedLimit=typeof e.sleepSpeedLimit<"u"?e.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof e.sleepTimeLimit<"u"?e.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new E,this.quaternion=new Bn,this.initQuaternion=new Bn,this.previousQuaternion=new Bn,this.interpolatedQuaternion=new Bn,e.quaternion&&(this.quaternion.copy(e.quaternion),this.initQuaternion.copy(e.quaternion),this.previousQuaternion.copy(e.quaternion),this.interpolatedQuaternion.copy(e.quaternion)),this.angularVelocity=new E,e.angularVelocity&&this.angularVelocity.copy(e.angularVelocity),this.initAngularVelocity=new E,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new E,this.invInertia=new E,this.invInertiaWorld=new zs,this.invMassSolve=0,this.invInertiaSolve=new E,this.invInertiaWorldSolve=new zs,this.fixedRotation=typeof e.fixedRotation<"u"?e.fixedRotation:!1,this.angularDamping=typeof e.angularDamping<"u"?e.angularDamping:.01,this.linearFactor=new E(1,1,1),e.linearFactor&&this.linearFactor.copy(e.linearFactor),this.angularFactor=new E(1,1,1),e.angularFactor&&this.angularFactor.copy(e.angularFactor),this.aabb=new Kn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new E,this.isTrigger=!!e.isTrigger,e.shape&&this.addShape(e.shape),this.updateMassProperties()}wakeUp(){let e=this.sleepState;this.sleepState=r.AWAKE,this.wakeUpAfterNarrowphase=!1,e===r.SLEEPING&&this.dispatchEvent(r.wakeupEvent)}sleep(){this.sleepState=r.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(e){if(this.allowSleep){let t=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;t===r.AWAKE&&n<i?(this.sleepState=r.SLEEPY,this.timeLastSleepy=e,this.dispatchEvent(r.sleepyEvent)):t===r.SLEEPY&&n>i?this.wakeUp():t===r.SLEEPY&&e-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(r.sleepEvent))}}updateSolveMassProperties(){this.sleepState===r.SLEEPING||this.type===r.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new E),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new E),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new E),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new E),this.quaternion.vmult(e,t),t}addShape(e,t,n){let i=new E,s=new Bn;return t&&i.copy(t),n&&s.copy(n),this.shapes.push(e),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){let t=this.shapes.indexOf(e);return t===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null,this)}updateBoundingRadius(){let e=this.shapes,t=this.shapeOffsets,n=e.length,i=0;for(let s=0;s!==n;s++){let o=e[s];o.updateBoundingSphereRadius();let a=t[s].length(),c=o.boundingSphereRadius;a+c>i&&(i=a+c)}this.boundingRadius=i}updateAABB(){let e=this.shapes,t=this.shapeOffsets,n=this.shapeOrientations,i=e.length,s=Jb,o=Qb,a=this.quaternion,c=this.aabb,l=eM;for(let h=0;h!==i;h++){let d=e[h];a.vmult(t[h],s),s.vadd(this.position,s),a.mult(n[h],o),d.calculateWorldAABB(s,o,l.lowerBound,l.upperBound),h===0?c.copy(l):c.extend(l)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){let t=this.invInertia;if(!(t.x===t.y&&t.y===t.z&&!e)){let n=tM,i=nM;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(t,n),n.mmult(i,this.invInertiaWorld)}}applyForce(e,t){if(t===void 0&&(t=new E),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=sM;t.cross(e,n),this.force.vadd(e,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(e,t){if(t===void 0&&(t=new E),this.type!==r.DYNAMIC)return;let n=rM,i=oM;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,i),this.applyForce(n,i)}applyTorque(e){this.type===r.DYNAMIC&&(this.sleepState===r.SLEEPING&&this.wakeUp(),this.torque.vadd(e,this.torque))}applyImpulse(e,t){if(t===void 0&&(t=new E),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=t,i=aM;i.copy(e),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let s=cM;n.cross(e,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(e,t){if(t===void 0&&(t=new E),this.type!==r.DYNAMIC)return;let n=lM,i=hM;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,i),this.applyImpulse(n,i)}updateMassProperties(){let e=uM;this.invMass=this.mass>0?1/this.mass:0;let t=this.inertia,n=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),qi.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!n?1/t.x:0,t.y>0&&!n?1/t.y:0,t.z>0&&!n?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){let n=new E;return e.vsub(this.position,n),this.angularVelocity.cross(n,t),this.velocity.vadd(t,t),t}integrate(e,t,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===r.DYNAMIC||this.type===r.KINEMATIC)||this.sleepState===r.SLEEPING)return;let i=this.velocity,s=this.angularVelocity,o=this.position,a=this.force,c=this.torque,l=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*e;i.x+=a.x*f*u.x,i.y+=a.y*f*u.y,i.z+=a.z*f*u.z;let g=d.elements,v=this.angularFactor,m=c.x*v.x,x=c.y*v.y,p=c.z*v.z;s.x+=e*(g[0]*m+g[1]*x+g[2]*p),s.y+=e*(g[3]*m+g[4]*x+g[5]*p),s.z+=e*(g[6]*m+g[7]*x+g[8]*p),o.x+=i.x*e,o.y+=i.y*e,o.z+=i.z*e,l.integrate(this.angularVelocity,e,this.angularFactor,l),t&&(n?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};rt.idCounter=0;rt.COLLIDE_EVENT_NAME="collide";rt.DYNAMIC=Od.DYNAMIC;rt.STATIC=Od.STATIC;rt.KINEMATIC=Od.KINEMATIC;rt.AWAKE=zd.AWAKE;rt.SLEEPY=zd.SLEEPY;rt.SLEEPING=zd.SLEEPING;rt.wakeupEvent={type:"wakeup"};rt.sleepyEvent={type:"sleepy"};rt.sleepEvent={type:"sleep"};var Jb=new E,Qb=new Bn,eM=new Kn,tM=new zs,nM=new zs,iM=new zs,sM=new E,rM=new E,oM=new E,aM=new E,cM=new E,lM=new E,hM=new E,uM=new E,ih=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(e,t){return!((e.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&e.collisionFilterMask)===0||((e.type&rt.STATIC)!==0||e.sleepState===rt.SLEEPING)&&((t.type&rt.STATIC)!==0||t.sleepState===rt.SLEEPING))}intersectionTest(e,t,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,n,i):this.doBoundingSphereBroadphase(e,t,n,i)}doBoundingSphereBroadphase(e,t,n,i){let s=dM;t.position.vsub(e.position,s);let o=(e.boundingRadius+t.boundingRadius)**2;s.lengthSquared()<o&&(n.push(e),i.push(t))}doBoundingBoxBroadphase(e,t,n,i){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(n.push(e),i.push(t))}makePairsUnique(e,t){let n=fM,i=pM,s=mM,o=e.length;for(let a=0;a!==o;a++)i[a]=e[a],s[a]=t[a];e.length=0,t.length=0;for(let a=0;a!==o;a++){let c=i[a].id,l=s[a].id,h=c<l?`${c},${l}`:`${l},${c}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let c=n.keys.pop(),l=n[c];e.push(i[l]),t.push(s[l]),delete n[c]}}setWorld(e){}static boundingSphereCheck(e,t){let n=new E;e.position.vsub(t.position,n);let i=e.shapes[0],s=t.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(e,t,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},dM=new E;new E;new Bn;new E;var fM={keys:[]},pM=[],mM=[];new E;var jA=new E;new E;var Rd=class extends ih{constructor(){super()}collisionPairs(e,t,n){let i=e.bodies,s=i.length,o,a;for(let c=0;c!==s;c++)for(let l=0;l!==c;l++)o=i[c],a=i[l],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,t,n)}aabbQuery(e,t,n){n===void 0&&(n=[]);for(let i=0;i<e.bodies.length;i++){let s=e.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(t)&&n.push(s)}return n}},vo=class{constructor(){this.rayFromWorld=new E,this.rayToWorld=new E,this.hitNormalWorld=new E,this.hitPointWorld=new E,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,n,i,s,o,a){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=o,this.distance=a}},qm,Xm,Ym,jm,Zm,Km,$m,kd={CLOSEST:1,ANY:2,ALL:4};qm=Ve.types.SPHERE;Xm=Ve.types.PLANE;Ym=Ve.types.BOX;jm=Ve.types.CYLINDER;Zm=Ve.types.CONVEXPOLYHEDRON;Km=Ve.types.HEIGHTFIELD;$m=Ve.types.TRIMESH;var ni=class r{get[qm](){return this._intersectSphere}get[Xm](){return this._intersectPlane}get[Ym](){return this._intersectBox}get[jm](){return this._intersectConvex}get[Zm](){return this._intersectConvex}get[Km](){return this._intersectHeightfield}get[$m](){return this._intersectTrimesh}constructor(e,t){e===void 0&&(e=new E),t===void 0&&(t=new E),this.from=e.clone(),this.to=t.clone(),this.direction=new E,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=r.ANY,this.result=new vo,this.hasHit=!1,this.callback=n=>{}}intersectWorld(e,t){return this.mode=t.mode||r.ANY,this.result=t.result||new vo,this.skipBackfaces=!!t.skipBackfaces,this.collisionFilterMask=typeof t.collisionFilterMask<"u"?t.collisionFilterMask:-1,this.collisionFilterGroup=typeof t.collisionFilterGroup<"u"?t.collisionFilterGroup:-1,this.checkCollisionResponse=typeof t.checkCollisionResponse<"u"?t.checkCollisionResponse:!0,t.from&&this.from.copy(t.from),t.to&&this.to.copy(t.to),this.callback=t.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Fm),Td.length=0,e.broadphase.aabbQuery(e,Fm,Td),this.intersectBodies(Td),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=gM,s=xM;for(let o=0,a=e.shapes.length;o<a;o++){let c=e.shapes[o];if(!(n&&!c.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[o],s),e.quaternion.vmult(e.shapeOffsets[o],i),i.vadd(e.position,i),this.intersectShape(c,s,i,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let n=0,i=e.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(e[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,n,i){let s=this.from;if(NM(s,this.direction,n)>e.boundingSphereRadius)return;let a=this[e.type];a&&a.call(this,e,t,n,i,e)}_intersectBox(e,t,n,i,s){return this._intersectConvex(e.convexPolyhedronRepresentation,t,n,i,s)}_intersectPlane(e,t,n,i,s){let o=this.from,a=this.to,c=this.direction,l=new E(0,0,1);t.vmult(l,l);let h=new E;o.vsub(n,h);let d=h.dot(l);a.vsub(n,h);let u=h.dot(l);if(d*u>0||o.distanceTo(a)<d)return;let f=l.dot(c);if(Math.abs(f)<this.precision)return;let g=new E,v=new E,m=new E;o.vsub(n,g);let x=-l.dot(g)/f;c.scale(x,v),o.vadd(v,m),this.reportIntersection(l,m,s,i,-1)}getAABB(e){let{lowerBound:t,upperBound:n}=e,i=this.to,s=this.from;t.x=Math.min(i.x,s.x),t.y=Math.min(i.y,s.y),t.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(e,t,n,i,s){e.data,e.elementSize;let o=vM;o.from.copy(this.from),o.to.copy(this.to),Nt.pointToLocalFrame(n,t,o.from,o.from),Nt.pointToLocalFrame(n,t,o.to,o.to),o.updateDirection();let a=yM,c,l,h,d;c=l=0,h=d=e.data.length-1;let u=new Kn;o.getAABB(u),e.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),c=Math.max(c,a[0]),l=Math.max(l,a[1]),e.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=c;f<h;f++)for(let g=l;g<d;g++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(f,g,u),!!u.overlapsRay(o)){if(e.getConvexTrianglePillar(f,g,!1),Nt.pointToWorldFrame(n,t,e.pillarOffset,Zl),this._intersectConvex(e.pillarConvex,t,Zl,i,s,Dm),this.result.shouldStop)return;e.getConvexTrianglePillar(f,g,!0),Nt.pointToWorldFrame(n,t,e.pillarOffset,Zl),this._intersectConvex(e.pillarConvex,t,Zl,i,s,Dm)}}}_intersectSphere(e,t,n,i,s){let o=this.from,a=this.to,c=e.radius,l=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-c**2,u=h**2-4*l*d,f=_M,g=bM;if(!(u<0))if(u===0)o.lerp(a,u,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1);else{let v=(-h-Math.sqrt(u))/(2*l),m=(-h+Math.sqrt(u))/(2*l);if(v>=0&&v<=1&&(o.lerp(a,v,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1))}}_intersectConvex(e,t,n,i,s,o){let a=MM,c=Bm,l=o&&o.faceList||null,h=e.faces,d=e.vertices,u=e.faceNormals,f=this.direction,g=this.from,v=this.to,m=g.distanceTo(v),x=l?l.length:h.length,p=this.result;for(let y=0;!p.shouldStop&&y<x;y++){let b=l?l[y]:y,T=h[b],w=u[b],I=t,_=n;c.copy(d[T[0]]),I.vmult(c,c),c.vadd(_,c),c.vsub(g,c),I.vmult(w,a);let S=f.dot(a);if(Math.abs(S)<this.precision)continue;let R=a.dot(c)/S;if(!(R<0)){f.scale(R,Vn),Vn.vadd(g,Vn),mi.copy(d[T[0]]),I.vmult(mi,mi),_.vadd(mi,mi);for(let C=1;!p.shouldStop&&C<T.length-1;C++){Hi.copy(d[T[C]]),Wi.copy(d[T[C+1]]),I.vmult(Hi,Hi),I.vmult(Wi,Wi),_.vadd(Hi,Hi),_.vadd(Wi,Wi);let F=Vn.distanceTo(g);!(r.pointInTriangle(Vn,mi,Hi,Wi)||r.pointInTriangle(Vn,Hi,mi,Wi))||F>m||this.reportIntersection(a,Vn,s,i,b)}}}}_intersectTrimesh(e,t,n,i,s,o){let a=TM,c=PM,l=LM,h=Bm,d=AM,u=EM,f=CM,g=IM,v=RM,m=e.indices;e.vertices;let x=this.from,p=this.to,y=this.direction;l.position.copy(n),l.quaternion.copy(t),Nt.vectorToLocalFrame(n,t,y,d),Nt.pointToLocalFrame(n,t,x,u),Nt.pointToLocalFrame(n,t,p,f),f.x*=e.scale.x,f.y*=e.scale.y,f.z*=e.scale.z,u.x*=e.scale.x,u.y*=e.scale.y,u.z*=e.scale.z,f.vsub(u,d),d.normalize();let b=u.distanceSquared(f);e.tree.rayQuery(this,l,c);for(let T=0,w=c.length;!this.result.shouldStop&&T!==w;T++){let I=c[T];e.getNormal(I,a),e.getVertex(m[I*3],mi),mi.vsub(u,h);let _=d.dot(a),S=a.dot(h)/_;if(S<0)continue;d.scale(S,Vn),Vn.vadd(u,Vn),e.getVertex(m[I*3+1],Hi),e.getVertex(m[I*3+2],Wi);let R=Vn.distanceSquared(u);!(r.pointInTriangle(Vn,Hi,mi,Wi)||r.pointInTriangle(Vn,mi,Hi,Wi))||R>b||(Nt.vectorToWorldFrame(t,a,v),Nt.pointToWorldFrame(n,t,Vn,g),this.reportIntersection(v,g,s,i,I))}c.length=0}reportIntersection(e,t,n,i,s){let o=this.from,a=this.to,c=o.distanceTo(t),l=this.result;if(!(this.skipBackfaces&&e.dot(this.direction)>0))switch(l.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case r.ALL:this.hasHit=!0,l.set(o,a,e,t,n,i,c),l.hasHit=!0,this.callback(l);break;case r.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,a,e,t,n,i,c));break;case r.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,a,e,t,n,i,c),l.shouldStop=!0;break}}static pointInTriangle(e,t,n,i){i.vsub(t,vr),n.vsub(t,Ea),e.vsub(t,Ad);let s=vr.dot(vr),o=vr.dot(Ea),a=vr.dot(Ad),c=Ea.dot(Ea),l=Ea.dot(Ad),h,d;return(h=c*a-o*l)>=0&&(d=s*l-o*a)>=0&&h+d<s*c-o*o}};ni.CLOSEST=kd.CLOSEST;ni.ANY=kd.ANY;ni.ALL=kd.ALL;var Fm=new Kn,Td=[],Ea=new E,Ad=new E,gM=new E,xM=new Bn,Vn=new E,mi=new E,Hi=new E,Wi=new E;new E;new vo;var Dm={faceList:[0]},Zl=new E,vM=new ni,yM=[],_M=new E,bM=new E,MM=new E,SM=new E,wM=new E,Bm=new E,TM=new E,AM=new E,EM=new E,CM=new E,RM=new E,IM=new E;new Kn;var PM=[],LM=new Nt,vr=new E,Kl=new E;function NM(r,e,t){t.vsub(r,vr);let n=vr.dot(e);return e.scale(n,Kl),Kl.vadd(r,Kl),t.distanceTo(Kl)}var sh=class r extends ih{static checkBounds(e,t,n){let i,s;n===0?(i=e.position.x,s=t.position.x):n===1?(i=e.position.y,s=t.position.y):n===2&&(i=e.position.z,s=t.position.z);let o=e.boundingRadius,a=t.boundingRadius,c=i+o;return s-a<c}static insertionSortX(e){for(let t=1,n=e.length;t<n;t++){let i=e[t],s;for(s=t-1;s>=0&&!(e[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)e[s+1]=e[s];e[s+1]=i}return e}static insertionSortY(e){for(let t=1,n=e.length;t<n;t++){let i=e[t],s;for(s=t-1;s>=0&&!(e[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)e[s+1]=e[s];e[s+1]=i}return e}static insertionSortZ(e){for(let t=1,n=e.length;t<n;t++){let i=e[t],s;for(s=t-1;s>=0&&!(e[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)e[s+1]=e[s];e[s+1]=i}return e}constructor(e){super(),this.axisList=[],this.world=null,this.axisIndex=0;let t=this.axisList;this._addBodyHandler=n=>{t.push(n.body)},this._removeBodyHandler=n=>{let i=t.indexOf(n.body);i!==-1&&t.splice(i,1)},e&&this.setWorld(e)}setWorld(e){this.axisList.length=0;for(let t=0;t<e.bodies.length;t++)this.axisList.push(e.bodies[t]);e.removeEventListener("addBody",this._addBodyHandler),e.removeEventListener("removeBody",this._removeBodyHandler),e.addEventListener("addBody",this._addBodyHandler),e.addEventListener("removeBody",this._removeBodyHandler),this.world=e,this.dirty=!0}collisionPairs(e,t,n){let i=this.axisList,s=i.length,o=this.axisIndex,a,c;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){let l=i[a];for(c=a+1;c<s;c++){let h=i[c];if(this.needBroadphaseCollision(l,h)){if(!r.checkBounds(l,h,o))break;this.intersectionTest(l,h,t,n)}}}}sortList(){let e=this.axisList,t=this.axisIndex,n=e.length;for(let i=0;i!==n;i++){let s=e[i];s.aabbNeedsUpdate&&s.updateAABB()}t===0?r.insertionSortX(e):t===1?r.insertionSortY(e):t===2&&r.insertionSortZ(e)}autoDetectAxis(){let e=0,t=0,n=0,i=0,s=0,o=0,a=this.axisList,c=a.length,l=1/c;for(let f=0;f!==c;f++){let g=a[f],v=g.position.x;e+=v,t+=v*v;let m=g.position.y;n+=m,i+=m*m;let x=g.position.z;s+=x,o+=x*x}let h=t-e*e*l,d=i-n*n*l,u=o-s*s*l;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(e,t,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,s="x";i===1&&(s="y"),i===2&&(s="z");let o=this.axisList;t.lowerBound[s],t.upperBound[s];for(let a=0;a<o.length;a++){let c=o[a];c.aabbNeedsUpdate&&c.updateAABB(),c.aabb.overlaps(t)&&n.push(c)}return n}},rh=class{static defaults(e,t){e===void 0&&(e={});for(let n in t)n in e||(e[n]=t[n]);return e}},Id=class r{constructor(e,t,n){n===void 0&&(n={}),n=rh.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=e,this.bodyB=t,this.id=r.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(e&&e.wakeUp(),t&&t.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!0}disable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!1}};Id.idCounter=0;var oh=class{constructor(){this.spatial=new E,this.rotational=new E}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}},Pa=class r{constructor(e,t,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=r.idCounter++,this.minForce=n,this.maxForce=i,this.bi=e,this.bj=t,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new oh,this.jacobianElementB=new oh,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,n){let i=t,s=e,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*s*(1+4*i))}computeB(e,t,n){let i=this.computeGW(),s=this.computeGq(),o=this.computeGiMf();return-s*e-i*t-o*n}computeGq(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,o=i.position;return e.spatial.dot(s)+t.spatial.dot(o)}computeGW(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,o=i.velocity,a=n.angularVelocity,c=i.angularVelocity;return e.multiplyVectors(s,a)+t.multiplyVectors(o,c)}computeGWlambda(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,o=i.vlambda,a=n.wlambda,c=i.wlambda;return e.multiplyVectors(s,a)+t.multiplyVectors(o,c)}computeGiMf(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,o=n.torque,a=i.force,c=i.torque,l=n.invMassSolve,h=i.invMassSolve;return s.scale(l,Um),a.scale(h,Om),n.invInertiaWorldSolve.vmult(o,zm),i.invInertiaWorldSolve.vmult(c,km),e.multiplyVectors(Um,zm)+t.multiplyVectors(Om,km)}computeGiMGt(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,c=i.invInertiaWorldSolve,l=s+o;return a.vmult(e.rotational,$l),l+=$l.dot(e.rotational),c.vmult(t.rotational,$l),l+=$l.dot(t.rotational),l}addToWlambda(e){let t=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,o=FM;i.vlambda.addScaledVector(i.invMassSolve*e,t.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*e,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(t.rotational,o),i.wlambda.addScaledVector(e,o,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,o),s.wlambda.addScaledVector(e,o,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Pa.idCounter=0;var Um=new E,Om=new E,zm=new E,km=new E,$l=new E,FM=new E,Pd=class extends Pa{constructor(e,t,n){n===void 0&&(n=1e6),super(e,t,0,n),this.restitution=0,this.ri=new E,this.rj=new E,this.ni=new E}computeB(e){let t=this.a,n=this.b,i=this.bi,s=this.bj,o=this.ri,a=this.rj,c=DM,l=BM,h=i.velocity,d=i.angularVelocity;i.force,i.torque;let u=s.velocity,f=s.angularVelocity;s.force,s.torque;let g=UM,v=this.jacobianElementA,m=this.jacobianElementB,x=this.ni;o.cross(x,c),a.cross(x,l),x.negate(v.spatial),c.negate(v.rotational),m.spatial.copy(x),m.rotational.copy(l),g.copy(s.position),g.vadd(a,g),g.vsub(i.position,g),g.vsub(o,g);let p=x.dot(g),y=this.restitution+1,b=y*u.dot(x)-y*h.dot(x)+f.dot(l)-d.dot(c),T=this.computeGiMf();return-p*t-b*n-e*T}getImpactVelocityAlongNormal(){let e=OM,t=zM,n=kM,i=VM,s=GM;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,e),this.bj.getVelocityAtWorldPoint(i,t),e.vsub(t,s),this.ni.dot(s)}},DM=new E,BM=new E,UM=new E,OM=new E,zM=new E,kM=new E,VM=new E,GM=new E;var ZA=new E,KA=new E;var $A=new E,JA=new E;new E;new E;var QA=new E,eE=new E;var tE=new E,nE=new E,ah=class extends Pa{constructor(e,t,n){super(e,t,-n,n),this.ri=new E,this.rj=new E,this.t=new E}computeB(e){this.a;let t=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,s=HM,o=WM,a=this.t;n.cross(a,s),i.cross(a,o);let c=this.jacobianElementA,l=this.jacobianElementB;a.negate(c.spatial),s.negate(c.rotational),l.spatial.copy(a),l.rotational.copy(o);let h=this.computeGW(),d=this.computeGiMf();return-h*t-e*d}},HM=new E,WM=new E,yr=class r{constructor(e,t,n){n=rh.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=r.idCounter++,this.materials=[e,t],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};yr.idCounter=0;var _r=class r{constructor(e){e===void 0&&(e={});let t="";typeof e=="string"&&(t=e,e={}),this.name=t,this.id=r.idCounter++,this.friction=typeof e.friction<"u"?e.friction:-1,this.restitution=typeof e.restitution<"u"?e.restitution:-1}};_r.idCounter=0;var iE=new E,sE=new E,rE=new E,oE=new E,aE=new E,cE=new E,lE=new E,hE=new E,uE=new E,dE=new E,fE=new E;var pE=new E,mE=new E;new E;new E;new E;var gE=new E,xE=new E,vE=new E;new ni;new E;var yE=new E,_E=new E,bE=[new E(1,0,0),new E(0,1,0),new E(0,0,1)],ME=new E;var SE=new E,wE=new E,TE=new E;var AE=new E,EE=new E,CE=new E,RE=new E;var IE=new E,PE=new E,LE=new E;var NE=new E,FE=new E;var DE=new E,BE=new E,UE=new E,OE=new E,zE=new E,kE=new E,VE=new E,La=class extends nh{constructor(e,t,n,i){if(e===void 0&&(e=1),t===void 0&&(t=1),n===void 0&&(n=1),i===void 0&&(i=8),e<0)throw new Error("The cylinder radiusTop cannot be negative.");if(t<0)throw new Error("The cylinder radiusBottom cannot be negative.");let s=i,o=[],a=[],c=[],l=[],h=[],d=Math.cos,u=Math.sin;o.push(new E(-t*u(0),-n*.5,t*d(0))),l.push(0),o.push(new E(-e*u(0),n*.5,e*d(0))),h.push(1);for(let g=0;g<s;g++){let v=2*Math.PI/s*(g+1),m=2*Math.PI/s*(g+.5);g<s-1?(o.push(new E(-t*u(v),-n*.5,t*d(v))),l.push(2*g+2),o.push(new E(-e*u(v),n*.5,e*d(v))),h.push(2*g+3),c.push([2*g,2*g+1,2*g+3,2*g+2])):c.push([2*g,2*g+1,1,0]),(s%2===1||g<s/2)&&a.push(new E(-u(m),0,d(m)))}c.push(l),a.push(new E(0,1,0));let f=[];for(let g=0;g<h.length;g++)f.push(h[h.length-g-1]);c.push(f),super({vertices:o,faces:c,axes:a}),this.type=Ve.types.CYLINDER,this.radiusTop=e,this.radiusBottom=t,this.height=n,this.numSegments=i}};var GE=new E;var HE=new E,WE=new E,qE=new E,XE=new E,YE=new E,jE=new E,ZE=new E,KE=new E,$E=new E;var JE=new E,QE=new Kn;var eC=new E,tC=new Kn,nC=new E,iC=new E,sC=new E,rC=new E,oC=new E,aC=new E,cC=new E,lC=new Kn,hC=new E,uC=new Nt,dC=new Kn,Ld=class{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){let t=this.equations,n=t.indexOf(e);n!==-1&&t.splice(n,1)}removeAllEquations(){this.equations.length=0}},Nd=class extends Ld{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let n=0,i=this.iterations,s=this.tolerance*this.tolerance,o=this.equations,a=o.length,c=t.bodies,l=c.length,h=e,d,u,f,g,v,m;if(a!==0)for(let b=0;b!==l;b++)c[b].updateSolveMassProperties();let x=XM,p=YM,y=qM;x.length=a,p.length=a,y.length=a;for(let b=0;b!==a;b++){let T=o[b];y[b]=0,p[b]=T.computeB(h),x[b]=1/T.computeC()}if(a!==0){for(let w=0;w!==l;w++){let I=c[w],_=I.vlambda,S=I.wlambda;_.set(0,0,0),S.set(0,0,0)}for(n=0;n!==i;n++){g=0;for(let w=0;w!==a;w++){let I=o[w];d=p[w],u=x[w],m=y[w],v=I.computeGWlambda(),f=u*(d-v-I.eps*m),m+f<I.minForce?f=I.minForce-m:m+f>I.maxForce&&(f=I.maxForce-m),y[w]+=f,g+=f>0?f:-f,I.addToWlambda(f)}if(g*g<s)break}for(let w=0;w!==l;w++){let I=c[w],_=I.velocity,S=I.angularVelocity;I.vlambda.vmul(I.linearFactor,I.vlambda),_.vadd(I.vlambda,_),I.wlambda.vmul(I.angularFactor,I.wlambda),S.vadd(I.wlambda,S)}let b=o.length,T=1/h;for(;b--;)o[b].multiplier=y[b]*T}return n}},qM=[],XM=[],YM=[];var fC=rt.STATIC;var Fd=class{constructor(){this.objects=[],this.type=Object}release(){let e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(e){let t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}},Dd=class extends Fd{constructor(){super(...arguments),this.type=E}constructObject(){return new E}},Gt={sphereSphere:Ve.types.SPHERE,spherePlane:Ve.types.SPHERE|Ve.types.PLANE,boxBox:Ve.types.BOX|Ve.types.BOX,sphereBox:Ve.types.SPHERE|Ve.types.BOX,planeBox:Ve.types.PLANE|Ve.types.BOX,convexConvex:Ve.types.CONVEXPOLYHEDRON,sphereConvex:Ve.types.SPHERE|Ve.types.CONVEXPOLYHEDRON,planeConvex:Ve.types.PLANE|Ve.types.CONVEXPOLYHEDRON,boxConvex:Ve.types.BOX|Ve.types.CONVEXPOLYHEDRON,sphereHeightfield:Ve.types.SPHERE|Ve.types.HEIGHTFIELD,boxHeightfield:Ve.types.BOX|Ve.types.HEIGHTFIELD,convexHeightfield:Ve.types.CONVEXPOLYHEDRON|Ve.types.HEIGHTFIELD,sphereParticle:Ve.types.PARTICLE|Ve.types.SPHERE,planeParticle:Ve.types.PLANE|Ve.types.PARTICLE,boxParticle:Ve.types.BOX|Ve.types.PARTICLE,convexParticle:Ve.types.PARTICLE|Ve.types.CONVEXPOLYHEDRON,cylinderCylinder:Ve.types.CYLINDER,sphereCylinder:Ve.types.SPHERE|Ve.types.CYLINDER,planeCylinder:Ve.types.PLANE|Ve.types.CYLINDER,boxCylinder:Ve.types.BOX|Ve.types.CYLINDER,convexCylinder:Ve.types.CONVEXPOLYHEDRON|Ve.types.CYLINDER,heightfieldCylinder:Ve.types.HEIGHTFIELD|Ve.types.CYLINDER,particleCylinder:Ve.types.PARTICLE|Ve.types.CYLINDER,sphereTrimesh:Ve.types.SPHERE|Ve.types.TRIMESH,planeTrimesh:Ve.types.PLANE|Ve.types.TRIMESH},Bd=class{get[Gt.sphereSphere](){return this.sphereSphere}get[Gt.spherePlane](){return this.spherePlane}get[Gt.boxBox](){return this.boxBox}get[Gt.sphereBox](){return this.sphereBox}get[Gt.planeBox](){return this.planeBox}get[Gt.convexConvex](){return this.convexConvex}get[Gt.sphereConvex](){return this.sphereConvex}get[Gt.planeConvex](){return this.planeConvex}get[Gt.boxConvex](){return this.boxConvex}get[Gt.sphereHeightfield](){return this.sphereHeightfield}get[Gt.boxHeightfield](){return this.boxHeightfield}get[Gt.convexHeightfield](){return this.convexHeightfield}get[Gt.sphereParticle](){return this.sphereParticle}get[Gt.planeParticle](){return this.planeParticle}get[Gt.boxParticle](){return this.boxParticle}get[Gt.convexParticle](){return this.convexParticle}get[Gt.cylinderCylinder](){return this.convexConvex}get[Gt.sphereCylinder](){return this.sphereConvex}get[Gt.planeCylinder](){return this.planeConvex}get[Gt.boxCylinder](){return this.boxConvex}get[Gt.convexCylinder](){return this.convexConvex}get[Gt.heightfieldCylinder](){return this.heightfieldCylinder}get[Gt.particleCylinder](){return this.particleCylinder}get[Gt.sphereTrimesh](){return this.sphereTrimesh}get[Gt.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Dd,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,n,i,s,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=e,a.bj=t):a=new Pd(e,t),a.enabled=e.collisionResponse&&t.collisionResponse&&n.collisionResponse&&i.collisionResponse;let c=this.currentContactMaterial;a.restitution=c.restitution,a.setSpookParams(c.contactEquationStiffness,c.contactEquationRelaxation,this.world.dt);let l=n.material||e.material,h=i.material||t.material;return l&&h&&l.restitution>=0&&h.restitution>=0&&(a.restitution=l.restitution*h.restitution),a.si=s||n,a.sj=o||i,a}createFrictionEquationsFromContact(e,t){let n=e.bi,i=e.bj,s=e.si,o=e.sj,a=this.world,c=this.currentContactMaterial,l=c.friction,h=s.material||n.material,d=o.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(l=h.friction*d.friction),l>0){let u=l*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let g=this.frictionEquationPool,v=g.length?g.pop():new ah(n,i,u*f),m=g.length?g.pop():new ah(n,i,u*f);return v.bi=m.bi=n,v.bj=m.bj=i,v.minForce=m.minForce=-u*f,v.maxForce=m.maxForce=u*f,v.ri.copy(e.ri),v.rj.copy(e.rj),m.ri.copy(e.ri),m.rj.copy(e.rj),e.ni.tangents(v.t,m.t),v.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),m.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),v.enabled=m.enabled=e.enabled,t.push(v,m),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];xr.setZero(),go.setZero(),xo.setZero();let s=t.bi;t.bj;for(let a=0;a!==e;a++)t=this.result[this.result.length-1-a],t.bi!==s?(xr.vadd(t.ni,xr),go.vadd(t.ri,go),xo.vadd(t.rj,xo)):(xr.vsub(t.ni,xr),go.vadd(t.rj,go),xo.vadd(t.ri,xo));let o=1/e;go.scale(o,n.ri),xo.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),xr.normalize(),xr.tangents(n.t,i.t)}getContacts(e,t,n,i,s,o,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let c=KM,l=$M,h=jM,d=ZM;for(let u=0,f=e.length;u!==f;u++){let g=e[u],v=t[u],m=null;g.material&&v.material&&(m=n.getContactMaterial(g.material,v.material)||null);let x=g.type&rt.KINEMATIC&&v.type&rt.STATIC||g.type&rt.STATIC&&v.type&rt.KINEMATIC||g.type&rt.KINEMATIC&&v.type&rt.KINEMATIC;for(let p=0;p<g.shapes.length;p++){g.quaternion.mult(g.shapeOrientations[p],c),g.quaternion.vmult(g.shapeOffsets[p],h),h.vadd(g.position,h);let y=g.shapes[p];for(let b=0;b<v.shapes.length;b++){v.quaternion.mult(v.shapeOrientations[b],l),v.quaternion.vmult(v.shapeOffsets[b],d),d.vadd(v.position,d);let T=v.shapes[b];if(!(y.collisionFilterMask&T.collisionFilterGroup&&T.collisionFilterMask&y.collisionFilterGroup)||h.distanceTo(d)>y.boundingSphereRadius+T.boundingSphereRadius)continue;let w=null;y.material&&T.material&&(w=n.getContactMaterial(y.material,T.material)||null),this.currentContactMaterial=w||m||n.defaultContactMaterial;let I=y.type|T.type,_=this[I];if(_){let S=!1;y.type<T.type?S=_.call(this,y,T,h,d,c,l,g,v,y,T,x):S=_.call(this,T,y,d,h,l,c,v,g,y,T,x),S&&x&&(n.shapeOverlapKeeper.set(y.id,T.id),n.bodyOverlapKeeper.set(g.id,v.id))}}}}}sphereSphere(e,t,n,i,s,o,a,c,l,h,d){if(d)return n.distanceSquared(i)<(e.radius+t.radius)**2;let u=this.createContactEquation(a,c,e,t,l,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(e.radius,u.ri),u.rj.scale(-t.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(c.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(e,t,n,i,s,o,a,c,l,h,d){let u=this.createContactEquation(a,c,e,t,l,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(e.radius,u.ri),n.vsub(i,Jl),u.ni.scale(u.ni.dot(Jl),Vm),Jl.vsub(Vm,u.rj),-Jl.dot(u.ni)<=e.radius){if(d)return!0;let f=u.ri,g=u.rj;f.vadd(n,f),f.vsub(a.position,f),g.vadd(i,g),g.vsub(c.position,g),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(e,t,n,i,s,o,a,c,l,h,d){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,n,i,s,o,a,c,e,t,d)}sphereBox(e,t,n,i,s,o,a,c,l,h,d){let u=this.v3pool,f=SS;n.vsub(i,Ql),t.getSideNormals(f,o);let g=e.radius,v=!1,m=TS,x=AS,p=ES,y=null,b=0,T=0,w=0,I=null;for(let D=0,k=f.length;D!==k&&v===!1;D++){let X=_S;X.copy(f[D]);let K=X.length();X.normalize();let se=Ql.dot(X);if(se<K+g&&se>0){let ae=bS,te=MS;ae.copy(f[(D+1)%3]),te.copy(f[(D+2)%3]);let Le=ae.length(),j=te.length();ae.normalize(),te.normalize();let re=Ql.dot(ae),B=Ql.dot(te);if(re<Le&&re>-Le&&B<j&&B>-j){let J=Math.abs(se-K-g);if((I===null||J<I)&&(I=J,T=re,w=B,y=K,m.copy(X),x.copy(ae),p.copy(te),b++,d))return!0}}}if(b){v=!0;let D=this.createContactEquation(a,c,e,t,l,h);m.scale(-g,D.ri),D.ni.copy(m),D.ni.negate(D.ni),m.scale(y,m),x.scale(T,x),m.vadd(x,m),p.scale(w,p),m.vadd(p,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),D.rj.vadd(i,D.rj),D.rj.vsub(c.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}let _=u.get(),S=wS;for(let D=0;D!==2&&!v;D++)for(let k=0;k!==2&&!v;k++)for(let X=0;X!==2&&!v;X++)if(_.set(0,0,0),D?_.vadd(f[0],_):_.vsub(f[0],_),k?_.vadd(f[1],_):_.vsub(f[1],_),X?_.vadd(f[2],_):_.vsub(f[2],_),i.vadd(_,S),S.vsub(n,S),S.lengthSquared()<g*g){if(d)return!0;v=!0;let K=this.createContactEquation(a,c,e,t,l,h);K.ri.copy(S),K.ri.normalize(),K.ni.copy(K.ri),K.ri.scale(g,K.ri),K.rj.copy(_),K.ri.vadd(n,K.ri),K.ri.vsub(a.position,K.ri),K.rj.vadd(i,K.rj),K.rj.vsub(c.position,K.rj),this.result.push(K),this.createFrictionEquationsFromContact(K,this.frictionResult)}u.release(_),_=null;let R=u.get(),C=u.get(),F=u.get(),N=u.get(),O=u.get(),L=f.length;for(let D=0;D!==L&&!v;D++)for(let k=0;k!==L&&!v;k++)if(D%3!==k%3){f[k].cross(f[D],R),R.normalize(),f[D].vadd(f[k],C),F.copy(n),F.vsub(C,F),F.vsub(i,F);let X=F.dot(R);R.scale(X,N);let K=0;for(;K===D%3||K===k%3;)K++;O.copy(n),O.vsub(N,O),O.vsub(C,O),O.vsub(i,O);let se=Math.abs(X),ae=O.length();if(se<f[K].length()&&ae<g){if(d)return!0;v=!0;let te=this.createContactEquation(a,c,e,t,l,h);C.vadd(N,te.rj),te.rj.copy(te.rj),O.negate(te.ni),te.ni.normalize(),te.ri.copy(te.rj),te.ri.vadd(i,te.ri),te.ri.vsub(n,te.ri),te.ri.normalize(),te.ri.scale(g,te.ri),te.ri.vadd(n,te.ri),te.ri.vsub(a.position,te.ri),te.rj.vadd(i,te.rj),te.rj.vsub(c.position,te.rj),this.result.push(te),this.createFrictionEquationsFromContact(te,this.frictionResult)}}u.release(R,C,F,N,O)}planeBox(e,t,n,i,s,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,n,i,s,o,a,c,e,t,d)}convexConvex(e,t,n,i,s,o,a,c,l,h,d,u,f){let g=GS;if(!(n.distanceTo(i)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,n,s,i,o,g,u,f)){let v=[],m=HS;e.clipAgainstHull(n,s,t,i,o,g,-100,100,v);let x=0;for(let p=0;p!==v.length;p++){if(d)return!0;let y=this.createContactEquation(a,c,e,t,l,h),b=y.ri,T=y.rj;g.negate(y.ni),v[p].normal.negate(m),m.scale(v[p].depth,m),v[p].point.vadd(m,b),T.copy(v[p].point),b.vsub(n,b),T.vsub(i,T),b.vadd(n,b),b.vsub(a.position,b),T.vadd(i,T),T.vsub(c.position,T),this.result.push(y),x++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&x&&this.createFrictionFromAverage(x)}}sphereConvex(e,t,n,i,s,o,a,c,l,h,d){let u=this.v3pool;n.vsub(i,CS);let f=t.faceNormals,g=t.faces,v=t.vertices,m=e.radius,x=!1;for(let p=0;p!==v.length;p++){let y=v[p],b=LS;o.vmult(y,b),i.vadd(b,b);let T=PS;if(b.vsub(n,T),T.lengthSquared()<m*m){if(d)return!0;x=!0;let w=this.createContactEquation(a,c,e,t,l,h);w.ri.copy(T),w.ri.normalize(),w.ni.copy(w.ri),w.ri.scale(m,w.ri),b.vsub(i,w.rj),w.ri.vadd(n,w.ri),w.ri.vsub(a.position,w.ri),w.rj.vadd(i,w.rj),w.rj.vsub(c.position,w.rj),this.result.push(w),this.createFrictionEquationsFromContact(w,this.frictionResult);return}}for(let p=0,y=g.length;p!==y&&x===!1;p++){let b=f[p],T=g[p],w=NS;o.vmult(b,w);let I=FS;o.vmult(v[T[0]],I),I.vadd(i,I);let _=DS;w.scale(-m,_),n.vadd(_,_);let S=BS;_.vsub(I,S);let R=S.dot(w),C=US;if(n.vsub(I,C),R<0&&C.dot(w)>0){let F=[];for(let N=0,O=T.length;N!==O;N++){let L=u.get();o.vmult(v[T[N]],L),i.vadd(L,L),F.push(L)}if(yS(F,w,n)){if(d)return!0;x=!0;let N=this.createContactEquation(a,c,e,t,l,h);w.scale(-m,N.ri),w.negate(N.ni);let O=u.get();w.scale(-R,O);let L=u.get();w.scale(-m,L),n.vsub(i,N.rj),N.rj.vadd(L,N.rj),N.rj.vadd(O,N.rj),N.rj.vadd(i,N.rj),N.rj.vsub(c.position,N.rj),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),u.release(O),u.release(L),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult);for(let D=0,k=F.length;D!==k;D++)u.release(F[D]);return}else for(let N=0;N!==T.length;N++){let O=u.get(),L=u.get();o.vmult(v[T[(N+1)%T.length]],O),o.vmult(v[T[(N+2)%T.length]],L),i.vadd(O,O),i.vadd(L,L);let D=RS;L.vsub(O,D);let k=IS;D.unit(k);let X=u.get(),K=u.get();n.vsub(O,K);let se=K.dot(k);k.scale(se,X),X.vadd(O,X);let ae=u.get();if(X.vsub(n,ae),se>0&&se*se<D.lengthSquared()&&ae.lengthSquared()<m*m){if(d)return!0;let te=this.createContactEquation(a,c,e,t,l,h);X.vsub(i,te.rj),X.vsub(n,te.ni),te.ni.normalize(),te.ni.scale(m,te.ri),te.rj.vadd(i,te.rj),te.rj.vsub(c.position,te.rj),te.ri.vadd(n,te.ri),te.ri.vsub(a.position,te.ri),this.result.push(te),this.createFrictionEquationsFromContact(te,this.frictionResult);for(let Le=0,j=F.length;Le!==j;Le++)u.release(F[Le]);u.release(O),u.release(L),u.release(X),u.release(ae),u.release(K);return}u.release(O),u.release(L),u.release(X),u.release(ae),u.release(K)}for(let N=0,O=F.length;N!==O;N++)u.release(F[N])}}}planeConvex(e,t,n,i,s,o,a,c,l,h,d){let u=OS,f=zS;f.set(0,0,1),s.vmult(f,f);let g=0,v=kS;for(let m=0;m!==t.vertices.length;m++)if(u.copy(t.vertices[m]),o.vmult(u,u),i.vadd(u,u),u.vsub(n,v),f.dot(v)<=0){if(d)return!0;let p=this.createContactEquation(a,c,e,t,l,h),y=VS;f.scale(f.dot(v),y),u.vsub(y,y),y.vsub(n,p.ri),p.ni.copy(f),u.vsub(i,p.rj),p.ri.vadd(n,p.ri),p.ri.vsub(a.position,p.ri),p.rj.vadd(i,p.rj),p.rj.vsub(c.position,p.rj),this.result.push(p),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(p,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}boxConvex(e,t,n,i,s,o,a,c,l,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,n,i,s,o,a,c,e,t,d)}sphereHeightfield(e,t,n,i,s,o,a,c,l,h,d){let u=t.data,f=e.radius,g=t.elementSize,v=t1,m=e1;Nt.pointToLocalFrame(i,o,n,m);let x=Math.floor((m.x-f)/g)-1,p=Math.ceil((m.x+f)/g)+1,y=Math.floor((m.y-f)/g)-1,b=Math.ceil((m.y+f)/g)+1;if(p<0||b<0||x>u.length||y>u[0].length)return;x<0&&(x=0),p<0&&(p=0),y<0&&(y=0),b<0&&(b=0),x>=u.length&&(x=u.length-1),p>=u.length&&(p=u.length-1),b>=u[0].length&&(b=u[0].length-1),y>=u[0].length&&(y=u[0].length-1);let T=[];t.getRectMinMax(x,y,p,b,T);let w=T[0],I=T[1];if(m.z-f>I||m.z+f<w)return;let _=this.result;for(let S=x;S<p;S++)for(let R=y;R<b;R++){let C=_.length,F=!1;if(t.getConvexTrianglePillar(S,R,!1),Nt.pointToWorldFrame(i,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(F=this.sphereConvex(e,t.pillarConvex,n,v,s,o,a,c,e,t,d)),d&&F||(t.getConvexTrianglePillar(S,R,!0),Nt.pointToWorldFrame(i,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(F=this.sphereConvex(e,t.pillarConvex,n,v,s,o,a,c,e,t,d)),d&&F))return!0;if(_.length-C>2)return}}boxHeightfield(e,t,n,i,s,o,a,c,l,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,n,i,s,o,a,c,e,t,d)}convexHeightfield(e,t,n,i,s,o,a,c,l,h,d){let u=t.data,f=t.elementSize,g=e.boundingSphereRadius,v=JS,m=QS,x=$S;Nt.pointToLocalFrame(i,o,n,x);let p=Math.floor((x.x-g)/f)-1,y=Math.ceil((x.x+g)/f)+1,b=Math.floor((x.y-g)/f)-1,T=Math.ceil((x.y+g)/f)+1;if(y<0||T<0||p>u.length||b>u[0].length)return;p<0&&(p=0),y<0&&(y=0),b<0&&(b=0),T<0&&(T=0),p>=u.length&&(p=u.length-1),y>=u.length&&(y=u.length-1),T>=u[0].length&&(T=u[0].length-1),b>=u[0].length&&(b=u[0].length-1);let w=[];t.getRectMinMax(p,b,y,T,w);let I=w[0],_=w[1];if(!(x.z-g>_||x.z+g<I))for(let S=p;S<y;S++)for(let R=b;R<T;R++){let C=!1;if(t.getConvexTrianglePillar(S,R,!1),Nt.pointToWorldFrame(i,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(C=this.convexConvex(e,t.pillarConvex,n,v,s,o,a,c,null,null,d,m,null)),d&&C||(t.getConvexTrianglePillar(S,R,!0),Nt.pointToWorldFrame(i,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(C=this.convexConvex(e,t.pillarConvex,n,v,s,o,a,c,null,null,d,m,null)),d&&C))return!0}}sphereParticle(e,t,n,i,s,o,a,c,l,h,d){let u=YS;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=e.radius*e.radius){if(d)return!0;let g=this.createContactEquation(c,a,t,e,l,h);u.normalize(),g.rj.copy(u),g.rj.scale(e.radius,g.rj),g.ni.copy(u),g.ni.negate(g.ni),g.ri.set(0,0,0),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}planeParticle(e,t,n,i,s,o,a,c,l,h,d){let u=WS;u.set(0,0,1),a.quaternion.vmult(u,u);let f=qS;if(i.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;let v=this.createContactEquation(c,a,t,e,l,h);v.ni.copy(u),v.ni.negate(v.ni),v.ri.set(0,0,0);let m=XS;u.scale(u.dot(i),m),i.vsub(m,m),v.rj.copy(m),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(e,t,n,i,s,o,a,c,l,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,n,i,s,o,a,c,e,t,d)}convexParticle(e,t,n,i,s,o,a,c,l,h,d){let u=-1,f=ZS,g=KS,v=null,m=jS;if(m.copy(i),m.vsub(n,m),s.conjugate(Gm),Gm.vmult(m,m),e.pointIsInside(m)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(n,s),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(s);for(let x=0,p=e.faces.length;x!==p;x++){let y=[e.worldVertices[e.faces[x][0]]],b=e.worldFaceNormals[x];i.vsub(y[0],Hm);let T=-b.dot(Hm);if(v===null||Math.abs(T)<Math.abs(v)){if(d)return!0;v=T,u=x,f.copy(b)}}if(u!==-1){let x=this.createContactEquation(c,a,t,e,l,h);f.scale(v,g),g.vadd(i,g),g.vsub(n,g),x.rj.copy(g),f.negate(x.ni),x.ri.set(0,0,0);let p=x.ri,y=x.rj;p.vadd(i,p),p.vsub(c.position,p),y.vadd(n,y),y.vsub(a.position,y),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(e,t,n,i,s,o,a,c,l,h,d){return this.convexHeightfield(t,e,i,n,o,s,c,a,l,h,d)}particleCylinder(e,t,n,i,s,o,a,c,l,h,d){return this.convexParticle(t,e,i,n,o,s,c,a,l,h,d)}sphereTrimesh(e,t,n,i,s,o,a,c,l,h,d){let u=rS,f=oS,g=aS,v=cS,m=lS,x=hS,p=pS,y=sS,b=nS,T=mS;Nt.pointToLocalFrame(i,o,n,m);let w=e.radius;p.lowerBound.set(m.x-w,m.y-w,m.z-w),p.upperBound.set(m.x+w,m.y+w,m.z+w),t.getTrianglesInAABB(p,T);let I=iS,_=e.radius*e.radius;for(let N=0;N<T.length;N++)for(let O=0;O<3;O++)if(t.getVertex(t.indices[T[N]*3+O],I),I.vsub(m,b),b.lengthSquared()<=_){if(y.copy(I),Nt.pointToWorldFrame(i,o,y,I),I.vsub(n,b),d)return!0;let L=this.createContactEquation(a,c,e,t,l,h);L.ni.copy(b),L.ni.normalize(),L.ri.copy(L.ni),L.ri.scale(e.radius,L.ri),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),L.rj.copy(I),L.rj.vsub(c.position,L.rj),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult)}for(let N=0;N<T.length;N++)for(let O=0;O<3;O++){t.getVertex(t.indices[T[N]*3+O],u),t.getVertex(t.indices[T[N]*3+(O+1)%3],f),f.vsub(u,g),m.vsub(f,x);let L=x.dot(g);m.vsub(u,x);let D=x.dot(g);if(D>0&&L<0&&(m.vsub(u,x),v.copy(g),v.normalize(),D=x.dot(v),v.scale(D,x),x.vadd(u,x),x.distanceTo(m)<e.radius)){if(d)return!0;let X=this.createContactEquation(a,c,e,t,l,h);x.vsub(m,X.ni),X.ni.normalize(),X.ni.scale(e.radius,X.ri),X.ri.vadd(n,X.ri),X.ri.vsub(a.position,X.ri),Nt.pointToWorldFrame(i,o,x,x),x.vsub(c.position,X.rj),Nt.vectorToWorldFrame(o,X.ni,X.ni),Nt.vectorToWorldFrame(o,X.ri,X.ri),this.result.push(X),this.createFrictionEquationsFromContact(X,this.frictionResult)}}let S=uS,R=dS,C=fS,F=tS;for(let N=0,O=T.length;N!==O;N++){t.getTriangleVertices(T[N],S,R,C),t.getNormal(T[N],F),m.vsub(S,x);let L=x.dot(F);if(F.scale(L,x),m.vsub(x,x),L=x.distanceTo(m),ni.pointInTriangle(x,S,R,C)&&L<e.radius){if(d)return!0;let D=this.createContactEquation(a,c,e,t,l,h);x.vsub(m,D.ni),D.ni.normalize(),D.ni.scale(e.radius,D.ri),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),Nt.pointToWorldFrame(i,o,x,x),x.vsub(c.position,D.rj),Nt.vectorToWorldFrame(o,D.ni,D.ni),Nt.vectorToWorldFrame(o,D.ri,D.ri),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}}T.length=0}planeTrimesh(e,t,n,i,s,o,a,c,l,h,d){let u=new E,f=JM;f.set(0,0,1),s.vmult(f,f);for(let g=0;g<t.vertices.length/3;g++){t.getVertex(g,u);let v=new E;v.copy(u),Nt.pointToWorldFrame(i,o,v,u);let m=QM;if(u.vsub(n,m),f.dot(m)<=0){if(d)return!0;let p=this.createContactEquation(a,c,e,t,l,h);p.ni.copy(f);let y=eS;f.scale(m.dot(f),y),u.vsub(y,y),p.ri.copy(y),p.ri.vsub(a.position,p.ri),p.rj.copy(u),p.rj.vsub(c.position,p.rj),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}}},xr=new E,go=new E,xo=new E,jM=new E,ZM=new E,KM=new Bn,$M=new Bn,JM=new E,QM=new E,eS=new E,tS=new E,nS=new E;new E;var iS=new E,sS=new E,rS=new E,oS=new E,aS=new E,cS=new E,lS=new E,hS=new E,uS=new E,dS=new E,fS=new E,pS=new Kn,mS=[],Jl=new E,Vm=new E,gS=new E,xS=new E,vS=new E;function yS(r,e,t){let n=null,i=r.length;for(let s=0;s!==i;s++){let o=r[s],a=gS;r[(s+1)%i].vsub(o,a);let c=xS;a.cross(e,c);let l=vS;t.vsub(o,l);let h=c.dot(l);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Ql=new E,_S=new E,bS=new E,MS=new E,SS=[new E,new E,new E,new E,new E,new E],wS=new E,TS=new E,AS=new E,ES=new E,CS=new E,RS=new E,IS=new E,PS=new E,LS=new E,NS=new E,FS=new E,DS=new E,BS=new E,US=new E;new E;new E;var OS=new E,zS=new E,kS=new E,VS=new E,GS=new E,HS=new E,WS=new E,qS=new E,XS=new E,YS=new E,Gm=new Bn,jS=new E;new E;var ZS=new E,Hm=new E,KS=new E,$S=new E,JS=new E,QS=[0],e1=new E,t1=new E,ch=class{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){let n=t;t=e,e=n}return e<<16|t}set(e,t){let n=this.getKey(e,t),i=this.current,s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let o=i.length-1;o>=s;o--)i[o+1]=i[o];i[s]=n}}tick(){let e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){let n=this.current,i=this.previous,s=n.length,o=i.length,a=0;for(let c=0;c<s;c++){let l=!1,h=n[c];for(;h>i[a];)a++;l=h===i[a],l||Wm(e,h)}a=0;for(let c=0;c<o;c++){let l=!1,h=i[c];for(;h>n[a];)a++;l=n[a]===h,l||Wm(t,h)}}};function Wm(r,e){r.push((e&4294901760)>>16,e&65535)}var Ed=(r,e)=>r<e?`${r}-${e}`:`${e}-${r}`,Ud=class{constructor(){this.data={keys:[]}}get(e,t){let n=Ed(e,t);return this.data[n]}set(e,t,n){let i=Ed(e,t);this.get(e,t)||this.data.keys.push(i),this.data[i]=n}delete(e,t){let n=Ed(e,t),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let e=this.data,t=e.keys;for(;t.length>0;){let n=t.pop();delete e[n]}}},lh=class extends th{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip!==void 0?e.quatNormalizeSkip:0,this.quatNormalizeFast=e.quatNormalizeFast!==void 0?e.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new E,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new E,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase!==void 0?e.broadphase:new Rd,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver!==void 0?e.solver:new Nd,this.constraints=[],this.narrowphase=new Bd(this),this.collisionMatrix=new eh,this.collisionMatrixPrevious=new eh,this.bodyOverlapKeeper=new ch,this.shapeOverlapKeeper=new ch,this.contactmaterials=[],this.contactMaterialTable=new Ud,this.defaultMaterial=new _r("default"),this.defaultContactMaterial=new yr(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){let e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){let t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,n){n instanceof vo?this.raycastClosest(e,t,{skipBackfaces:!0},n):this.raycastAll(e,t,{skipBackfaces:!0},n)}raycastAll(e,t,n,i){return n===void 0&&(n={}),n.mode=ni.ALL,n.from=e,n.to=t,n.callback=i,Cd.intersectWorld(this,n)}raycastAny(e,t,n,i){return n===void 0&&(n={}),n.mode=ni.ANY,n.from=e,n.to=t,n.result=i,Cd.intersectWorld(this,n)}raycastClosest(e,t,n,i){return n===void 0&&(n={}),n.mode=ni.CLOSEST,n.from=e,n.to=t,n.result=i,Cd.intersectWorld(this,n)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof rt&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;let t=this.bodies.length-1,n=this.bodies,i=n.indexOf(e);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){let t=this.bodies;for(let n=0;n<t.length;n++){let i=t[n].shapes;for(let s=0;s<i.length;s++){let o=i[s];if(o.id===e)return o}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){let t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);let n=mn.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{let i=n-this.lastCallTime;this.step(e,i,t)}this.lastCallTime=n}step(e,t,n){if(n===void 0&&(n=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;let i=mn.now(),s=0;for(;this.accumulator>=e&&s<n&&(this.internalStep(e),this.accumulator-=e,s++,!(mn.now()-i>e*1e3)););this.accumulator=this.accumulator%e;let o=this.accumulator/e;for(let a=0;a!==this.bodies.length;a++){let c=this.bodies[a];c.previousPosition.lerp(c.position,o,c.interpolatedPosition),c.previousQuaternion.slerp(c.quaternion,o,c.interpolatedQuaternion),c.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;let t=this.contacts,n=o1,i=a1,s=this.bodies.length,o=this.bodies,a=this.solver,c=this.gravity,l=this.doProfiling,h=this.profile,d=rt.DYNAMIC,u=-1/0,f=this.constraints,g=r1;c.length();let v=c.x,m=c.y,x=c.z,p=0;for(l&&(u=mn.now()),p=0;p!==s;p++){let N=o[p];if(N.type===d){let O=N.force,L=N.mass;O.x+=L*v,O.y+=L*m,O.z+=L*x}}for(let N=0,O=this.subsystems.length;N!==O;N++)this.subsystems[N].update();l&&(u=mn.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),l&&(h.broadphase=mn.now()-u);let y=f.length;for(p=0;p!==y;p++){let N=f[p];if(!N.collideConnected)for(let O=n.length-1;O>=0;O-=1)(N.bodyA===n[O]&&N.bodyB===i[O]||N.bodyB===n[O]&&N.bodyA===i[O])&&(n.splice(O,1),i.splice(O,1))}this.collisionMatrixTick(),l&&(u=mn.now());let b=s1,T=t.length;for(p=0;p!==T;p++)b.push(t[p]);t.length=0;let w=this.frictionEquations.length;for(p=0;p!==w;p++)g.push(this.frictionEquations[p]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,t,b,this.frictionEquations,g),l&&(h.narrowphase=mn.now()-u),l&&(u=mn.now()),p=0;p<this.frictionEquations.length;p++)a.addEquation(this.frictionEquations[p]);let I=t.length;for(let N=0;N!==I;N++){let O=t[N],L=O.bi,D=O.bj,k=O.si,X=O.sj,K;if(L.material&&D.material?K=this.getContactMaterial(L.material,D.material)||this.defaultContactMaterial:K=this.defaultContactMaterial,K.friction,L.material&&D.material&&(L.material.friction>=0&&D.material.friction>=0&&L.material.friction*D.material.friction,L.material.restitution>=0&&D.material.restitution>=0&&(O.restitution=L.material.restitution*D.material.restitution)),a.addEquation(O),L.allowSleep&&L.type===rt.DYNAMIC&&L.sleepState===rt.SLEEPING&&D.sleepState===rt.AWAKE&&D.type!==rt.STATIC){let se=D.velocity.lengthSquared()+D.angularVelocity.lengthSquared(),ae=D.sleepSpeedLimit**2;se>=ae*2&&(L.wakeUpAfterNarrowphase=!0)}if(D.allowSleep&&D.type===rt.DYNAMIC&&D.sleepState===rt.SLEEPING&&L.sleepState===rt.AWAKE&&L.type!==rt.STATIC){let se=L.velocity.lengthSquared()+L.angularVelocity.lengthSquared(),ae=L.sleepSpeedLimit**2;se>=ae*2&&(D.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(L,D,!0),this.collisionMatrixPrevious.get(L,D)||(Ca.body=D,Ca.contact=O,L.dispatchEvent(Ca),Ca.body=L,D.dispatchEvent(Ca)),this.bodyOverlapKeeper.set(L.id,D.id),this.shapeOverlapKeeper.set(k.id,X.id)}for(this.emitContactEvents(),l&&(h.makeContactConstraints=mn.now()-u,u=mn.now()),p=0;p!==s;p++){let N=o[p];N.wakeUpAfterNarrowphase&&(N.wakeUp(),N.wakeUpAfterNarrowphase=!1)}for(y=f.length,p=0;p!==y;p++){let N=f[p];N.update();for(let O=0,L=N.equations.length;O!==L;O++){let D=N.equations[O];a.addEquation(D)}}a.solve(e,this),l&&(h.solve=mn.now()-u),a.removeAllEquations();let _=Math.pow;for(p=0;p!==s;p++){let N=o[p];if(N.type&d){let O=_(1-N.linearDamping,e),L=N.velocity;L.scale(O,L);let D=N.angularVelocity;if(D){let k=_(1-N.angularDamping,e);D.scale(k,D)}}}this.dispatchEvent(i1),l&&(u=mn.now());let R=this.stepnumber%(this.quatNormalizeSkip+1)===0,C=this.quatNormalizeFast;for(p=0;p!==s;p++)o[p].integrate(e,R,C);this.clearForces(),this.broadphase.dirty=!0,l&&(h.integrate=mn.now()-u),this.stepnumber+=1,this.dispatchEvent(n1);let F=!0;if(this.allowSleep)for(F=!1,p=0;p!==s;p++){let N=o[p];N.sleepTick(this.time),N.sleepState!==rt.SLEEPING&&(F=!0)}this.hasActiveBodies=F}emitContactEvents(){let e=this.hasAnyEventListener("beginContact"),t=this.hasAnyEventListener("endContact");if((e||t)&&this.bodyOverlapKeeper.getDiff(ds,fs),e){for(let s=0,o=ds.length;s<o;s+=2)Ra.bodyA=this.getBodyById(ds[s]),Ra.bodyB=this.getBodyById(ds[s+1]),this.dispatchEvent(Ra);Ra.bodyA=Ra.bodyB=null}if(t){for(let s=0,o=fs.length;s<o;s+=2)Ia.bodyA=this.getBodyById(fs[s]),Ia.bodyB=this.getBodyById(fs[s+1]),this.dispatchEvent(Ia);Ia.bodyA=Ia.bodyB=null}ds.length=fs.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(ds,fs),n){for(let s=0,o=ds.length;s<o;s+=2){let a=this.getShapeById(ds[s]),c=this.getShapeById(ds[s+1]);ps.shapeA=a,ps.shapeB=c,a&&(ps.bodyA=a.body),c&&(ps.bodyB=c.body),this.dispatchEvent(ps)}ps.bodyA=ps.bodyB=ps.shapeA=ps.shapeB=null}if(i){for(let s=0,o=fs.length;s<o;s+=2){let a=this.getShapeById(fs[s]),c=this.getShapeById(fs[s+1]);ms.shapeA=a,ms.shapeB=c,a&&(ms.bodyA=a.body),c&&(ms.bodyB=c.body),this.dispatchEvent(ms)}ms.bodyA=ms.bodyB=ms.shapeA=ms.shapeB=null}}clearForces(){let e=this.bodies,t=e.length;for(let n=0;n!==t;n++){let i=e[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new Kn;var Cd=new ni,mn=globalThis.performance||{};if(!mn.now){let r=Date.now();mn.timing&&mn.timing.navigationStart&&(r=mn.timing.navigationStart),mn.now=()=>Date.now()-r}new E;var n1={type:"postStep"},i1={type:"preStep"},Ca={type:rt.COLLIDE_EVENT_NAME,body:null,contact:null},s1=[],r1=[],o1=[],a1=[],ds=[],fs=[],Ra={type:"beginContact",bodyA:null,bodyB:null},Ia={type:"endContact",bodyA:null,bodyB:null},ps={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},ms={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var Na=.03;function l1(r){for(let e of Object.keys(r.attributes))["position","normal","uv"].includes(e)||r.deleteAttribute(e);return r.attributes.uv||r.setAttribute("uv",new Rt(new Float32Array(r.attributes.position.count*2),2)),r}function hh(r,{keep:e=!1}={}){let t=new un;r.forEach(c=>{c.updateWorldMatrix(!0,!1),t.expandByObject(c)});let n=t.getCenter(new V),i=t.getSize(new V),s=new Ke().makeTranslation(-n.x,-n.y,-n.z),o=new Map;for(let c of r){let l=l1((c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone()).applyMatrix4(new Ke().multiplyMatrices(s,c.matrixWorld)));o.has(c.material)||o.set(c.material,[]),o.get(c.material).push(l),e||c.removeFromParent()}let a=new bt;for(let[c,l]of o){let h=new st(po(l),c);h.castShadow=h.receiveShadow=!0,a.add(h)}return a.position.copy(n),{group:a,size:i}}function Jm(r){let e=new bt,t=new un;for(let[i,s,o]of r){let a=new st(i,new Ot({color:s,roughness:.7}));a.position.y=o,a.castShadow=a.receiveShadow=!0,e.add(a)}t.setFromObject(e);let n=t.getCenter(new V);return e.children.forEach(i=>i.position.sub(n)),{group:e,size:t.getSize(new V)}}function Qm(r,e,t=(i,s)=>[i,s],n=[]){let i=new lh({gravity:new E(0,-9.8,0),allowSleep:!0});i.broadphase=new sh(i),i.defaultContactMaterial.friction=.45,i.defaultContactMaterial.restitution=.2;let s=new _r("ground"),o=new _r("tyres");i.addContactMaterial(new yr(o,s,{friction:1,restitution:.05})),i.addContactMaterial(new yr(o,o,{friction:.3,restitution:.1}));let a=(S,R,C,F,N,O)=>{let[L,D]=t(F,O),k=new rt({type:rt.STATIC,material:s,shape:new qi(new E(S/2,R/2,C/2))});k.position.set(L,N,D),k.aabbNeedsUpdate=!0,i.addBody(k)};a(50.9,1,12.4,-16.55,Na-.5,0),a(20,1,12.4,27,Na-.5,0),a(8.4,1,5.1,12.94,Na-.5,3.56);let c=new rt({type:rt.STATIC,material:s,shape:new qi(new E(300,.5,300))});c.position.set(20,-.5,60),c.aabbNeedsUpdate=!0,i.addBody(c),a(16.2,.25,.18,-.35,.15,.42),a(16.8,.25,5.7,0,.13,-2.48),a(10.9,.22,5.45,-14.25,.12,-2.7),a(22.25,.22,5.45,-30.795,.12,-2.7),a(20,.22,5.45,27,.12,-2.7),a(8.4,.9,.1,12.94,.45,.99),a(8.4,.9,.1,12.94,.45,6.09);let l=[];function h({group:S,size:R},C,F,{mass:N=1,shape:O,yaw:L=0,y:D,material:k}={}){S.position.set(C,D??Na+R.y/2+.002,F),S.rotation.y=L,r.add(S);let X=new rt({mass:N,shape:O??new qi(new E(R.x/2,R.y/2,R.z/2)),material:k,linearDamping:.12,angularDamping:.25,sleepSpeedLimit:.15,sleepTimeLimit:.4});return X.position.copy(S.position),X.quaternion.copy(S.quaternion),X.aabbNeedsUpdate=!0,i.addBody(X),X.sleep(),l.push({group:S,body:X,home:[S.position.clone(),S.quaternion.clone()]}),X}let d=S=>({group:S.group.clone(),size:S.size}),u=[];e.traverse(S=>S.isMesh&&u.push(S));let f=u.filter(S=>/^Red.?stool.?seat/i.test(S.name)),g=u.filter(S=>/^Stool.?leg/i.test(S.name)),v=S=>S.getWorldPosition(new V),m=null;for(let S of f){let R=v(S),C=g.filter(N=>{let O=v(N);return Math.hypot(O.x-R.x,O.z-R.z)<.4}),F=hh([S,...C]);m||(m=F),h(F,F.group.position.x,F.group.position.z,{mass:.8})}let x=u.find(S=>/^Spare.?tyre/i.test(S.name)),p=x&&hh([x],{keep:!0}),y=Jm([[new $t(.38,.04,.38),14243883,.02],[new as(.15,.5,16),15231279,.29],[new os(.095,.11,.07,16),16052196,.25]]),b=Jm([[new $t(.46,.82,.52),3107397,.41],[new $t(.5,.06,.58),12729133,.85],[new os(.06,.06,.5,10).rotateX(Math.PI/2),1908511,.06]]),T=new La(.05,.19,.54,10);if(m)for(let[S,R,C]of[[-9.6,3.1,.3],[-9,3.8,-.5],[2.7,2.5,.2],[3.1,3.1,-.4],[2.4,3.9,.2],[-16.5,4.4,.9]])h(d(m),S,R,{mass:.8,yaw:C});if(m)for(let[S,R,C]of[[-41.2,-1.8,.2],[-40,-1.8,-.3],[-38.6,-1.8,.5]])h(d(m),S,R,{mass:.8,yaw:C,y:.222+m.size.y/2});let w=[];e.traverse(S=>!S.isMesh&&/^Parked.?scooter/i.test(S.name)&&w.push(S));for(let S of w){let R=[];S.traverse(L=>L.isMesh&&R.push(L));let C=hh(R),{y:F,z:N}=C.size;h(C,C.group.position.x,C.group.position.z,{mass:6,material:o,shape:new qi(new E(.12,F/2,N/2))}).addShape(new qi(new E(.33,.06,.08)),new E(0,F/2-.34,-(N/2-.38)))}if(p){let S=p.size,R=new La(S.x/2,S.x/2,S.y,12);for(let[C,F,N]of[[7.4,1.3,0],[7.4,1.3,1],[4.2,4.6,0]])h(d(p),C,F,{mass:2,shape:R,y:Na+S.y*(N+.5)+.002})}for(let[S,R]of[[-15,2.5],[-14,2.5],[-13,2.5],[19,3],[19.8,3.6],[20.6,4.2],[33.5,2.8]])h(d(y),...t(S,R),{mass:.5,shape:T});for(let[S,R,C]of[[24.4,.4,0],[25,.4,.1],[32.6,.4,-.1]])h(d(b),...t(S,R),{mass:3,yaw:C});for(let S of n){let R=hh([S]);h(R,R.group.position.x,R.group.position.z,{mass:2.2,y:R.size.y/2+.002})}let I=new rt({type:rt.KINEMATIC,shape:new qi(new E(.95,.55,.26)),allowSleep:!1});i.addBody(I);let _=new E(0,1,0);return{props:l,bikeBody:I,onHit(S){I.addEventListener("collide",R=>{let C=Math.abs(R.contact.getImpactVelocityAlongNormal());if(C<.6||R.body.type!==rt.DYNAMIC)return;let F=R.body,N=F.mass>4,O=()=>(Math.random()-.5)*C*(N?.6:2.2),L=I.velocity.x,D=I.velocity.z,k=Math.hypot(L,D)||1,X=C*(N?.6:.4);F.velocity.y+=Math.min(3,C*.45)/(N?4:1),F.angularVelocity.set(F.angularVelocity.x+D/k*X+O(),F.angularVelocity.y+O()*.5,F.angularVelocity.z-L/k*X+O()),S(C)})},step(S,R,C,F){let N=Math.abs(C)>.01;I.position.set(R.position.x,.6,R.position.z),I.quaternion.setFromAxisAngle(_,F),I.velocity.set(Math.cos(F)*C,0,-Math.sin(F)*C);let O=l.some(L=>L.body.sleepState!==rt.SLEEPING);if(!N&&!O)return!1;i.step(1/60,S,4);for(let L of l)L.body.position.y<-2&&L.body.sleep(),L.group.position.copy(L.body.position),L.group.quaternion.copy(L.body.quaternion);return!0},reset(){for(let S of l){let[R,C]=S.home;S.body.position.copy(R),S.body.quaternion.copy(C),S.body.velocity.setZero(),S.body.angularVelocity.setZero(),S.body.aabbNeedsUpdate=!0,S.body.sleep(),S.group.position.copy(R),S.group.quaternion.copy(C)}}}}function eg(){let r=null,e=null,t=localStorage.getItem("ride-muted")==="1";function n(){if(r||t)return;r=new AudioContext;let i=r.createGain();i.gain.value=0,i.connect(r.destination);let s=r.createOscillator();s.type="sawtooth";let o=r.createOscillator();o.type="square";let a=r.createBiquadFilter();a.type="lowpass",a.frequency.value=380,a.Q.value=3;let c=r.createGain();c.gain.value=.55;let l=r.createOscillator();l.type="square";let h=r.createGain();h.gain.value=.45,l.connect(h).connect(c.gain),s.connect(a),o.connect(a),a.connect(c).connect(i);for(let x of[s,o,l])x.start();let d=r.sampleRate*2,u=r.createBuffer(1,d,r.sampleRate),f=u.getChannelData(0);for(let x=0;x<d;x++)f[x]=Math.random()*2-1;let g=r.createBufferSource();g.buffer=u,g.loop=!0;let v=r.createBiquadFilter();v.type="bandpass",v.frequency.value=2300,v.Q.value=9;let m=r.createGain();m.gain.value=0,g.connect(v).connect(m).connect(r.destination),g.start(),e={master:i,body:s,sub:o,lfo:l,filter:a,skid:m,squeal:v}}return{start:n,get muted(){return t},toggle(){return t=!t,localStorage.setItem("ride-muted",t?"1":"0"),t||n(),t},update(i,s,o){if(!e)return;let a=r.currentTime,c=(o??Math.min(Math.abs(i)/7,1.3))+s*.12,l=30+c*78;e.body.frequency.setTargetAtTime(l,a,.06),e.sub.frequency.setTargetAtTime(l/2,a,.06),e.lfo.frequency.setTargetAtTime(l/2.3,a,.06),e.filter.frequency.setTargetAtTime(260+c*820,a,.08),e.master.gain.setTargetAtTime(t?0:.035+c*.06,a,.12)},thump(i){if(!r||t)return;let s=r.currentTime,o=Math.floor(r.sampleRate*.14),a=r.createBuffer(1,o,r.sampleRate),c=a.getChannelData(0);for(let u=0;u<o;u++)c[u]=(Math.random()*2-1)*(1-u/o)**3;let l=r.createBufferSource(),h=r.createBiquadFilter(),d=r.createGain();l.buffer=a,h.type="bandpass",h.frequency.value=160+Math.random()*120,d.gain.value=Math.min(.5,i*.12),l.connect(h).connect(d).connect(r.destination),l.start(s)},clunk(){if(!r||t)return;let i=r.currentTime,s=Math.floor(r.sampleRate*.05),o=r.createBuffer(1,s,r.sampleRate),a=o.getChannelData(0);for(let d=0;d<s;d++)a[d]=(Math.random()*2-1)*(1-d/s)**4;let c=r.createBufferSource(),l=r.createBiquadFilter(),h=r.createGain();c.buffer=o,l.type="bandpass",l.frequency.value=700,l.Q.value=2,h.gain.value=.22,c.connect(l).connect(h).connect(r.destination),c.start(i)},skid(i){if(!e)return;let s=r.currentTime;e.skid.gain.setTargetAtTime(t?0:i*.09,s,.04),e.squeal.frequency.setTargetAtTime(2e3+i*700,s,.1)},pause(i){r&&(i?r.suspend():r.resume())}}}var yo={uTime:{value:0}};function Gd(r,{wind:e=null,water:t=null}={}){let n="fx"+(e?"w":"")+(t?"r":"");r.customProgramCacheKey=()=>n,r.onBeforeCompile=i=>{Object.assign(i.uniforms,yo),e&&(i.uniforms.uWind={value:new V(...e)}),t&&(i.uniforms.uFlow={value:new V(...t)}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying vec3 vFxWorld;`+(e?"uniform vec3 uWind;":"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(e?`{vec4 wp=modelMatrix*vec4(transformed,1.);
    float k=clamp((wp.y-uWind.y)/uWind.z,0.,1.5),s=sin(uTime*1.6+wp.x*.35+wp.z*.27)*.65+sin(uTime*2.7+wp.x*.9-wp.z*.4)*.3;
    transformed.x+=s*uWind.x*k;transformed.z+=s*uWind.x*k*.5;}`:"")).replace("#include <project_vertex>",`#include <project_vertex>
vFxWorld=(modelMatrix*vec4(transformed,1.)).xyz;`);let s=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime;varying vec3 vFxWorld;`+(t?"uniform vec3 uFlow;":""));t&&(s=s.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   {vec2 p=vFxWorld.xz-uFlow.xy*uTime;float t=uTime;
    vec2 g=vec2(cos(p.x*.8+t*1.1)*.5+cos((p.x+p.y)*.55-t*.7)*.35+cos(p.x*2.3-p.y*1.7+t*2.)*.15,
                sin(p.y*1.05-t*.9)*.5+cos((p.x-p.y)*.65+t*1.3)*.35+sin(p.y*2.1+p.x*1.3-t*1.8)*.15);
    normal=normalize(normal+(viewMatrix*vec4(g.x*uFlow.z,0.,g.y*uFlow.z,0.)).xyz);}`)),i.fragmentShader=s},r.needsUpdate=!0}function tg(r,e,t){let n=!1;for(let i=0,s=r.length-1;i<r.length;s=i++){let[o,a]=r[i],[c,l]=r[s];a>t!=l>t&&e<o+(t-a)*(c-o)/(l-a)&&(n=!n)}return n}function h1(r,e,t){let n=1e9;for(let i=0,s=r.length-1;i<r.length;s=i++){let[o,a]=r[s],[c,l]=r[i],h=c-o,d=l-a,u=Math.max(0,Math.min(1,((e-o)*h+(t-a)*d)/(h*h+d*d)));n=Math.min(n,Math.hypot(e-o-u*h,t-a-u*d))}return n}var Vd=(r,e,t,n=0)=>e>r[0]-n&&e<r[1]+n&&t>r[2]-n&&t<r[3]+n;function ng(r,e,t){let n=new tn;n.setAttribute("position",new Rt([-.035,0,0,.035,0,0,0,.34,0],3)),n.setAttribute("normal",new Rt([0,0,1,0,0,1,0,0,1],3)),n.setAttribute("color",new Rt([.55,.6,.5,.55,.6,.5,1.25,1.2,1],3));let i=new ra({vertexColors:!0,side:nn});i.onBeforeCompile=v=>{v.uniforms.uTime=yo.uTime,v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <project_vertex>",`vec4 mvPosition=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     mvPosition=instanceMatrix*mvPosition;
    #endif
    {float k=position.y/.34,w=sin(uTime*2.1+mvPosition.x*.45+mvPosition.z*.3)*.6+sin(uTime*3.4+mvPosition.x*1.3)*.3+.35;
     mvPosition.x+=w*.11*k*k;mvPosition.z+=w*.05*k*k;}
    mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;`)},i.customProgramCacheKey=()=>"grass";let s=7,o=()=>(s=s*16807%2147483647)/2147483647,a=[];r.islands.forEach((v,m)=>{let x=[v.land,...v.bank?[v.bank]:[]],p=[...v.roads,...v.blocks,...v.paved??[],v.strip,v.runway.apron,[v.runway.x0-2,v.runway.x1+2,v.runway.z-5,v.runway.z+5]],y=x.flat().map(C=>C[0]),b=x.flat().map(C=>C[1]),T=Math.min(...y),w=Math.max(...y),I=Math.min(...b),_=Math.max(...b),S=0,R=0;for(;S<1500&&R++<4e4;){let C=T+o()*(w-T),F=I+o()*(_-I),N=x.find(O=>tg(O,C,F));!N||h1(N,C,F)<3.6||p.some(O=>Vd(O,C,F,.8))||m===0&&(F<-7||Vd(r.letters?[r.letters.x-7,r.letters.x+7,r.letters.z-1,r.letters.z+1]:[0,0,0,0],C,F))||m===1&&(F<107.5||v.beach&&tg(v.beach,C,F)||F>180)||e.rects.some(O=>Vd(O,C,F,.4))||e.circles.some(([O,L,D])=>Math.hypot(C-O,F-L)<D+.4)||r.pads.some(O=>Math.abs(C-O.x)<2.6&&F>O.z-4.2&&F<O.z+2)||(a.push([C,F,m]),S++)}});let c=5,l=new Ii(n,i,a.length*c),h=new Ke,d=new yn,u=new ke,f=new V(0,1,0),g=0;for(let[v,m,x]of a)for(let p=0;p<c;p++){let y=o()*Math.PI*2,b=o()*.28,T=.7+o()*.7;d.setFromAxisAngle(f,o()*Math.PI),h.compose(new V(v+Math.cos(y)*b,0,m+Math.sin(y)*b),d,new V(T,T*(.8+o()*.5),T)),l.setMatrixAt(g,h),l.setColorAt(g,u.copy(t[x]).multiplyScalar(.85+o()*.3)),g++}return l.receiveShadow=!0,l.frustumCulled=!1,l}function ig(r,e){let t=[],n=[],i=[],s=(d,u)=>{let f=0;for(let p=0;p<d.length;p++){let y=d[p],b=d[(p+1)%d.length];f+=y[0]*b[1]-b[0]*y[1]}let g=f>0?1:-1,v=d.length,m=d.map((p,y)=>{let b=d[(y+1)%v],T=Math.hypot(b[0]-p[0],b[1]-p[1]);return[g*(b[1]-p[1])/T,-g*(b[0]-p[0])/T]}),x=0;for(let p=0;p<v;p++){let y=d[p],b=d[(p+1)%v],T=Math.hypot(b[0]-y[0],b[1]-y[1]);if(u(y,b)){x+=T;continue}let w=(R,C)=>{let F=m[(R-1+v)%v],N=m[R%v];if(!(!u(d[(R-1+v)%v],d[R%v])&&!u(d[R%v],d[(R+1)%v])))return C;let L=F[0]+N[0],D=F[1]+N[1],k=Math.hypot(L,D)||1,X=Math.max(.5,(L*N[0]+D*N[1])/k);return[L/k/X,D/k/X]},I=w(p,m[p]),_=w(p+1,m[p]),S=t.length/3;for(let[R,C,F]of[[y,I,x],[b,_,x+T]])for(let N of[.7,2.2])t.push(R[0]+C[0]*N,-.18,R[1]+C[1]*N),n.push(F,(N-.7)/1.5);i.push(S,S+1,S+2,S+1,S+3,S+2),x+=T}},[o,a]=r.islands;s(o.land,()=>!1),s(a.land,e),s(a.bank,e);let c=new tn;c.setAttribute("position",new Rt(t,3)),c.setAttribute("uv",new Rt(n,2)),c.setIndex(i);let l=new dn({transparent:!0,depthWrite:!1,side:nn,uniforms:{uTime:yo.uTime,uColor:{value:new ke(1,1,1)}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uTime;uniform vec3 uColor;varying vec2 vUv;void main(){
   float w=.5+.5*sin(uTime*1.05+vUv.x*.19),edge=.12+.5*w;
   float line=smoothstep(edge-.14,edge,vUv.y)*(1.-smoothstep(edge,edge+.07,vUv.y));
   float wash=(1.-smoothstep(0.,edge,vUv.y))*.3*(1.-w);
   float a=(line*.8+wash)*(.7+.3*sin(vUv.x*2.3+uTime*1.6))*(1.-smoothstep(.8,1.,vUv.y));
   gl_FragColor=vec4(uColor,a*.75);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}),h=new st(c,l);return h.renderOrder=1,h}var ks=3.2,uh=3.3;function u1(r,e,t){let n=[],i="";for(let s of e.split(" ")){let o=i?i+" "+s:s;r.measureText(o).width>t&&i?(n.push(i),i=s):i=o}return i&&n.push(i),n}function d1(r){let e=document.createElement("canvas");e.width=1024,e.height=600;let t=e.getContext("2d");t.fillStyle="#1f2427",t.fillRect(0,0,1024,600),t.fillStyle=r.colour,t.fillRect(0,0,22,600),t.fillRect(0,0,1024,10),t.fillStyle="#f3e9d6",t.font='bold 104px "Helvetica Neue",Arial,sans-serif',t.fillText(r.title,60,132,920),t.fillStyle="#e2d8c6",t.font='50px "Helvetica Neue",Arial,sans-serif',u1(t,r.blurb,910).slice(0,3).forEach((i,s)=>t.fillText(i,60,230+s*66)),t.fillStyle=r.colour==="#2b2f33"?"#ffc98c":r.colour,t.font="bold 40px ui-monospace,Menlo,monospace",t.fillText(r.stack.toUpperCase(),60,480,920),t.fillStyle="#ffc98c",t.font='bold 36px "Helvetica Neue",Arial,sans-serif',t.fillText("GitHub \u2197",60,552);let n=new ss(e);return n.colorSpace=Vt,n.anisotropy=4,n}function f1(r){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#262b2d",t.fillRect(0,0,512,512),t.strokeStyle="#f3e9d6",t.lineWidth=10,t.setLineDash([34,22]),t.strokeRect(22,22,468,468),t.setLineDash([]),t.fillStyle=r.colour;for(let[i,s]of[[22,22],[430,22],[22,430],[430,430]])t.fillRect(i,s,60,60);t.textAlign="center",t.fillStyle="#f3e9d6",t.font='bold 74px "PingFang TC","Heiti TC",sans-serif',t.fillText("\u505C\u8ECA\u958B\u555F",256,250),t.font='bold 36px "Helvetica Neue",Arial,sans-serif',t.fillText("STOP HERE TO OPEN",256,310),t.font="bold 60px Arial",t.fillText("\u2191",256,150);let n=new ss(e);return n.colorSpace=Vt,n.anisotropy=4,n}function sg(r,e){let t=new Ot({color:2238507,roughness:.6}),n=new Ot({color:5988451,roughness:.5,metalness:.4}),i=e.map(s=>{let o=new bt;o.position.set(s.x,0,s.z),r.add(o);let a=f1(s),c=new st(new _n(ks,ks).rotateX(-Math.PI/2),new Ot({map:a,roughness:.8,emissive:16777215,emissiveMap:a,emissiveIntensity:0}));c.position.y=.018,c.receiveShadow=!0,o.add(c);let l=new _n(ks-.3,ks-.3).rotateX(-Math.PI/2).translate(0,0,(ks-.3)/2),h=new st(l,new an({color:s.colour,transparent:!0,opacity:.6,depthWrite:!1}));h.position.set(0,.024,-(ks-.3)/2),h.scale.z=.001,h.visible=!1,o.add(h);let d=d1(s),u=new Ot({map:d,roughness:.55,emissive:16777215,emissiveMap:d,emissiveIntensity:0}),f=new st(new $t(4.4,2.6,.14),[t,t,t,t,u,t]);f.position.set(0,2.15,-uh),f.castShadow=f.receiveShadow=!0,o.add(f);for(let g of[-1.9,1.9]){let v=new st(new $t(.12,.9,.12),n);v.position.set(g,.45,-uh),v.castShadow=!0,o.add(v)}return{...s,group:o,fill:h,floor:c,front:u,level:0,opened:!1,rect:[s.x-2.25,s.x+2.25,s.z-uh-.12,s.z-uh+.12]}});return{list:i,at:(s,o)=>i.find(a=>Math.abs(s-a.x)<ks/2-.15&&Math.abs(o-a.z)<ks/2-.15),step(s,o,a){let c=!1;for(let l of i){let h=l===o&&a&&!l.opened||l===o&&l.opened?1:0,d=l.level;l.level=h>l.level?Math.min(1,l.level+s/1.2):Math.max(0,l.level-s*2.5),l!==o&&(l.opened=!1),l.level!==d&&(c=!0,l.fill.visible=l.level>0,l.fill.scale.z=Math.max(.001,l.level))}return c},night(s){for(let o of i)o.front.emissiveIntensity=.55*s,o.floor.material.emissiveIntensity=.35*s}}}var Hd=document.documentElement,_o=Hd.dataset.lang==="zh"?"zh":"en",ct=(r,e)=>_o==="zh"?e:r,rg=[],Fa=r=>{rg.push(r),r()};function Wd(r){_o=r,Hd.dataset.lang=r,Hd.lang=r==="zh"?"zh-Hant":"en";try{localStorage.setItem("ride-lang",r)}catch{}rg.forEach(e=>e())}Wd(_o);var Mr=r=>document.getElementById(r),br=(r,e)=>[bn("span",{"data-l":"en"},r),bn("span",{"data-l":"zh"},e)];function bn(r,e={},...t){let n=document.createElement(r);for(let[i,s]of Object.entries(e))i==="style"?Object.assign(n.style,s):n.setAttribute(i,s);return n.append(...t),n}function og({onStart:r,sound:e}){let t=Mr("intro"),n=Mr("begin"),i=Mr("introsound"),s=()=>{i.textContent=e.muted?"\u{1F507}":"\u{1F50A}",i.setAttribute("aria-label",e.muted?"Sound off":"Sound on")};i.onclick=()=>{e.toggle(),s()},s();let o=0;return{progress(a){let c=Math.floor(Math.min(a,1)*100);c<=o||(o=c,n.replaceChildren(...br(`Loading ${c}%`,`\u8F09\u5165\u4E2D ${c}%`)))},ready(){t.classList.add("ready"),n.disabled=!1,n.replaceChildren(...br("Start","\u958B\u59CB")),n.focus();let a=()=>{n.onclick=null,window.removeEventListener("keydown",c),e.start(),t.classList.add("leaving"),setTimeout(()=>t.hidden=!0,500),r()},c=l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),a())};n.onclick=a,window.addEventListener("keydown",c)},fail(){t.classList.add("ready","failed"),n.hidden=!0,Mr("introfail").hidden=!1}}}function ag({world:r,pads:e,stops:t,markers:n,player:i,travel:s,options:o}){let a=Mr("guide"),c=[...a.querySelectorAll("[data-tab]")],l=[...a.querySelectorAll("[data-page]")],h=Mr("mapcanvas"),d="home",u=0,f=null;function g(j){d=j;for(let re of c)re.setAttribute("aria-selected",String(re.dataset.tab===j));for(let re of l)re.hidden=re.dataset.page!==j;clearInterval(u),j==="map"&&(te(),u=setInterval(te,200)),j==="options"&&b()}function v(j=d){f=document.activeElement,a.hidden=!1,g(j),a.querySelector(`[data-tab="${j}"]`).focus()}function m(){a.hidden=!0,clearInterval(u),(f?.focus?f:Mr("world")).focus()}let x=(j,re,B)=>{m(),s(j,re,B)};c.forEach(j=>j.onclick=()=>g(j.dataset.tab)),a.querySelector(".shut").onclick=m,a.onclick=j=>{j.target===a&&m()},a.querySelectorAll("[data-goto]").forEach(j=>j.onclick=()=>g(j.dataset.goto));let p=a.querySelector(".projects");for(let j of e)p.append(bn("li",{},bn("span",{class:"dot",style:{background:j.colour}}),bn("div",{},bn("b",{},j.title),bn("small",{},j.blurb)),Object.assign(bn("button",{},...br("Go","\u524D\u5F80")),{onclick:()=>x(j.x,j.z+2.6,Math.PI/2)}),bn("a",{class:"btn",href:j.url,target:"_blank",rel:"noopener"},"GitHub \u2197")));for(let j of t)p.append(bn("li",{},bn("span",{class:"dot"}),bn("div",{},bn("b",{},j.title),bn("small",{},...br("On the street \xB7 ","\u8857\u4E0A\u7684\u5E97 \xB7 "),bn("span",{lang:"zh-Hant"},j.name))),Object.assign(bn("button",{},...br("Go","\u524D\u5F80")),{onclick:()=>x(j.x,j.z+2.65,0)}),bn("a",{class:"btn",href:j.link},...br("Details","\u4ECB\u7D39")," \u2197")));let y=[...a.querySelectorAll("[data-opt]")];function b(){for(let j of y){let re=o[j.dataset.opt];re.label&&(j.textContent=re.label())}}y.forEach(j=>j.onclick=()=>{o[j.dataset.opt].run(),b(),["respawn","reset"].includes(j.dataset.opt)&&m()});let T=a.querySelector(".places");for(let j of n)T.append(Object.assign(bn("button",{},j.icon+" ",...br(j.en,j.zh)),{onclick:()=>x(...j.at)}));let w={x0:-150,x1:166,z0:-82,z1:214},I=2.1,_=Math.cos(I),S=Math.sin(I),R=(w.x0+w.x1)/2,C=(w.z0+w.z1)/2,F=(j,re)=>[(j-R)*_-(re-C)*S,(j-R)*S+(re-C)*_],N={s:1,ox:0,oy:0},O=null,L=null,D={clamp:(j,re,B)=>Math.min(B,Math.max(re,j))},k=(j,re)=>{let[B,J]=F(j,re);return[B*N.s+N.ox,J*N.s+N.oy]},X=(j,re)=>{j.beginPath(),re.forEach(([B,J],ee)=>ee?j.lineTo(...k(B,J)):j.moveTo(...k(B,J))),j.closePath()},K=(j,[re,B,J,ee])=>{X(j,[[re,J],[B,J],[B,ee],[re,ee]]),j.fill()},se=(j,re,B)=>{j.beginPath(),re.forEach(([J,ee],we)=>we?j.lineTo(...k(J,ee)):j.moveTo(...k(J,ee))),B&&j.closePath(),j.stroke()},ae=(()=>{let j=r.islands[0].track?.ctrl??[],re=j.length,B=[];for(let J=0;J<re;J++){let[ee,we,Ie,Be]=[j[(J+re-1)%re],j[J],j[(J+1)%re],j[(J+2)%re]];for(let nt=0;nt<6;nt++){let ze=nt/6;B.push([0,1].map(je=>.5*(2*we[je]+(-ee[je]+Ie[je])*ze+(2*ee[je]-5*we[je]+4*Ie[je]-Be[je])*ze*ze+(-ee[je]+3*we[je]-3*Ie[je]+Be[je])*ze*ze*ze)))}}return B})();function te(){let j=h.getBoundingClientRect(),re=Math.min(devicePixelRatio,2);if(!j.width)return;h.width=j.width*re,h.height=j.height*re;let B=h.getContext("2d");B.setTransform(re,0,0,re,0,0);let J=r.islands.flatMap(ne=>[...ne.land,...ne.bank??[]]).map(([ne,ue])=>F(ne,ue)),ee=Math.min(...J.map(ne=>ne[0]))-12,we=Math.max(...J.map(ne=>ne[0]))+12,Ie=Math.min(...J.map(ne=>ne[1]))-12,Be=Math.max(...J.map(ne=>ne[1]))+12,nt=Math.min(j.width/(we-ee),j.height/(Be-Ie));N={s:nt,ox:(j.width-(we-ee)*nt)/2-ee*nt,oy:(j.height-(Be-Ie)*nt)/2-Ie*nt},B.fillStyle="#22414b",B.fillRect(0,0,j.width,j.height),B.strokeStyle="#2c5160",B.lineWidth=1;for(let ne=6;ne<j.height;ne+=18){B.beginPath();for(let ue=0;ue<j.width;ue+=6)B.lineTo(ue,ne+Math.sin(ue*.05)*2);B.stroke()}let[ze,je]=r.islands;B.strokeStyle="#d9c79a",B.lineWidth=Math.max(2,N.s*3),B.lineJoin="round",B.lineCap="round";for(let ne of[ze.land,je.land,je.bank])X(B,ne),B.stroke();B.fillStyle="#6f8f57",X(B,ze.land),B.fill(),B.save(),X(B,ze.land),B.clip(),B.strokeStyle="#55734a",B.lineWidth=N.s*30,se(B,ze.spine),B.strokeStyle="#41593b",B.lineWidth=N.s*14,se(B,ze.spine),B.restore(),B.fillStyle="#9a9a62",X(B,je.land),B.fill(),X(B,je.bank),B.fill(),je.beach&&(B.fillStyle="#e6d6a6",X(B,je.beach),B.fill()),ae.length&&(B.strokeStyle="#3b3d3f",B.lineWidth=Math.max(3,N.s*4.4),se(B,ae,!0),B.strokeStyle="#e8c23a",B.lineWidth=1,se(B,ae,!0));for(let ne of r.islands){B.fillStyle="#3b3d3f";for(let ve of ne.roads)K(B,ve);K(B,ne.strip),B.fillStyle="#b7ae9c";for(let ve of ne.paved??[])K(B,ve);let ue=ne.runway;B.fillStyle="#2e3133",K(B,[ue.x0,ue.x1,ue.z-3.5,ue.z+3.5]),K(B,ue.apron),B.strokeStyle="#e9e4d6",B.lineWidth=1,B.setLineDash([4,4]),se(B,[[ue.x0+3,ue.z],[ue.x1-3,ue.z]]),B.setLineDash([]),B.fillStyle="#c9c0ad";for(let ve of ne.blocks.slice(1))K(B,ve)}let mt=ze.runway,et=je.runway;B.strokeStyle="#f3e9d688",B.setLineDash([6,6]),B.lineWidth=1.5,B.beginPath(),B.moveTo(...k(mt.liftoff,mt.z)),B.bezierCurveTo(...k(mt.liftoff-30,mt.z),...k(et.touchdown-30,et.z),...k(et.touchdown,et.z)),B.stroke(),B.setLineDash([]),B.textAlign="center",B.fillStyle="#f3e9d6",B.font='bold 15px "PingFang TC","Helvetica Neue",sans-serif',B.fillText(ct("Taiwan","\u53F0\u7063"),...k(-130,48)),B.fillText(ct("Brisbane","\u6FB3\u6D32"),...k(108,74)),B.font='bold 12px "PingFang TC",sans-serif',B.fillText(ct("\u25B2 N","\u25B2 \u5317"),j.width-30,22);for(let ne of e)B.save(),B.translate(...k(ne.x,ne.z)),B.rotate(Math.PI/4),B.fillStyle=ne.colour,B.fillRect(-4,-4,8,8),B.strokeStyle="#f3e9d6",B.lineWidth=1,B.strokeRect(-4,-4,8,8),B.restore();B.font='13px "Apple Color Emoji","PingFang TC",sans-serif',B.textBaseline="middle";for(let ne of n){let[ue,ve]=k(ne.at[0],ne.at[1]);B.fillStyle=ne===O?"#ffc98c":"#1c2124e0",B.beginPath(),B.arc(ue,ve,11,0,7),B.fill(),B.fillStyle="#f3e9d6",B.fillText(ne.icon,ue,ve+1)}let me=O??L;if(me){let ne=me.zh?me.icon+" "+ct(me.en,me.zh):"\u25A6 "+me.title,ue=me.at??[me.x,me.z],[ve,le]=k(ue[0],ue[1]);B.font='bold 13px "PingFang TC","Helvetica Neue",sans-serif';let Te=B.measureText(ne).width+16,P=D.clamp(ve,Te/2+4,j.width-Te/2-4);B.fillStyle="#f3e9d6",B.fillRect(P-Te/2,le-38,Te,22),B.fillStyle="#1c2124",B.fillText(ne,P,le-27)}B.textBaseline="alphabetic";let{x:_e,z:ut,heading:U}=i();B.save(),B.translate(...k(_e,ut)),B.rotate(I-U),B.fillStyle="#ff7a45",B.strokeStyle="#fff",B.lineWidth=2,B.beginPath(),B.moveTo(10,0),B.lineTo(-6,7),B.lineTo(-3,0),B.lineTo(-6,-7),B.closePath(),B.fill(),B.stroke(),B.restore()}let Le=(j,re,B,J,ee)=>{let[we,Ie]=k(B,J);return Math.hypot(we-j,Ie-re)<ee};return h.onclick=j=>{let re=h.getBoundingClientRect(),B=j.clientX-re.left,J=j.clientY-re.top,ee=n.find(Ie=>Le(B,J,Ie.at[0],Ie.at[1],13)),we=!ee&&e.find(Ie=>Le(B,J,Ie.x,Ie.z,9));ee?x(...ee.at):we&&x(we.x,we.z+2.6,Math.PI/2)},h.onpointermove=j=>{let re=h.getBoundingClientRect(),B=j.clientX-re.left,J=j.clientY-re.top;O=n.find(ee=>Le(B,J,ee.at[0],ee.at[1],13))??null,L=O?null:e.find(ee=>Le(B,J,ee.x,ee.z,9))??null,h.style.cursor=O||L?"pointer":"default",te()},h.onpointerleave=()=>{O=L=null,te()},{open:v,close:m,get isOpen(){return!a.hidden},toggle(j){!a.hidden&&d===j?m():v(j)}}}function qd(r,e,t){let n=!1;for(let i=0,s=r.length-1;i<r.length;s=i++){let[o,a]=r[i],[c,l]=r[s];a>t!=l>t&&e<o+(t-a)*(c-o)/(l-a)&&(n=!n)}return n}function cg(r,e,t){let n=1e9;for(let i=0,s=r.length-1;i<r.length;s=i++){let[o,a]=r[s],[c,l]=r[i],h=c-o,d=l-a,u=Math.max(0,Math.min(1,((e-o)*h+(t-a)*d)/(h*h+d*d)));n=Math.min(n,Math.hypot(e-o-u*h,t-a-u*d))}return n}function p1(r,e,t,n){let i=n[0]-t[0],s=n[1]-t[1],o=Math.max(0,Math.min(1,((r-t[0])*i+(e-t[1])*s)/(i*i+s*s)));return Math.hypot(r-t[0]-o*i,e-t[1]-o*s)}var lg=(r,e,t)=>{let n=Math.max(0,Math.min(1,(t-r)/(e-r)));return n*n*(3-2*n)};function hg(r){let[e]=r.islands;function t(d,u){if(!qd(e.land,d,u))return 0;let f=e.spine,g=1e9;for(let p=0;p<f.length-1;p++)g=Math.min(g,p1(d,u,f[p],f[p+1]));let v=17*Math.exp(-((g/13)**2)),m=2.6*(Math.sin(d*.23+1.3)*Math.cos(u*.31)+.6*Math.sin(d*.41-u*.17)),x=Math.min(...e.flat.map(p=>Math.hypot(Math.max(p[0]-d,0,d-p[1]),Math.max(p[2]-u,0,u-p[3]))));return Math.max(0,(v+m*Math.min(1,v/6)+1.5)*lg(10.5,20,cg(e.land,d,u))*lg(3,13,x))}let n=new Float32Array(6380);for(let d=0;d<116;d++)for(let u=0;u<55;u++)n[d*55+u]=t(-146+d*2,-58+u*2);function i(d,u){let f=Math.floor((d- -146)/2),g=Math.floor((u- -58)/2);if(f<0||g<0||f>=115||g>=54)return 0;let v=n[f*55+g],m=n[(f+1)*55+g],x=n[(f+1)*55+g+1],p=n[f*55+g+1];if(Math.max(v,m,x,p)<.05)return 0;let y=(d- -146)/2-f,b=(u- -58)/2-g;return y>=b?v+y*(m-v)+b*(x-m):v+y*(x-p)+b*(p-v)}let s=(d,u)=>Math.hypot(i(d+1,u)-i(d-1,u),i(d,u+1)-i(d,u-1))/2,o=r.islands.flatMap(d=>[d.land,d.bank].filter(Boolean)),a=r.islands.flatMap(d=>d.ride),c=r.islands.flatMap(d=>d.noride??[]);function l(d,u){return c.some(f=>d>f[0]&&d<f[1]&&u>f[2]&&u<f[3])?!1:a.some(f=>qd(f,d,u))?!0:o.some(f=>qd(f,d,u)&&cg(f,d,u)>1.1)&&s(d,u)<1.5}return{height:i,rideable:l,tooSteep:(d,u)=>i(d,u)>.1&&s(d,u)>=1.5}}var cn=(r,e,t)=>new V(r,e,t),dh=cn(-.36,1.1,0),m1=cn(-.27,1.6,0),g1=r=>({hip:cn(-.33,1.05,.11*r),knee:cn(0,.98,.205*r),ankle:cn(-.07,.53,.2*r),shoulder:cn(-.26,1.46,.2*r),elbow:cn(-.08,1.28,.28*r),hand:cn(.33,1.3,.31*r)}),x1=/^(Head|Ear|Nose|Eye|Brow|Smile|Frame|Bridge|Temple|Hair|Fringe|Crown|Side_hair|Cowlick)/,v1=/^(Tank|Neck|Shoulder|Sling)/,fh=[2.2,4,5.8,7.6],y1=.42,Xd=(r,e,t)=>{let n=Math.min(1,Math.max(0,(t-r)/(e-r)));return n*n*(3-2*n)},Vs=(r,e,t,n)=>r+(e-r)*(1-Math.exp(-t*n));function ug(r,e,t,n){let i=e.clone().sub(r).normalize(),s=t.clone().addScaledVector(i,-t.dot(i)).normalize(),o=i.clone().cross(s);return n.makeBasis(i,s,o)}var Yd=(r,e,t)=>{let n=e.clone().sub(r).normalize();return t.clone().addScaledVector(n,-t.dot(n)).normalize()};function dg({bike:r,root:e,batch:t,levers:n,ground:i,bars:s}){let o=new bt;o.name="Rider rig",r.add(o),r.updateWorldMatrix(!0,!0);let a=[];e.traverse(me=>{me.isMesh&&a.push(me)});let c=me=>a.filter(_e=>me(_e.name)),l=new Ke;function h(me,_e,ut,U,ne=o){let ue=new bt;ne.add(ue),ue.position.copy(me),ue.quaternion.setFromRotationMatrix(ug(me,_e,ut,l)),ue.updateWorldMatrix(!0,!1);for(let ve of U)ue.attach(ve);return t(ue,null),ue.traverse(ve=>{ve.isMesh&&(ve.castShadow=ve.receiveShadow=!0)}),ue}function d(me,_e,ut,U,ne=1){me.position.copy(_e),me.quaternion.setFromRotationMatrix(ug(_e,ut,U,l)),me.scale.set(ne,1,1)}let u=new bt;o.add(u),u.position.copy(dh),u.rotation.order="YZX";let f=new bt;u.add(f),f.position.copy(m1).sub(dh),f.rotation.order="YZX",o.updateWorldMatrix(!0,!0),c(me=>x1.test(me)).forEach(me=>f.attach(me)),t(f,null),c(me=>v1.test(me)).forEach(me=>u.attach(me)),t(u,f);let g=new bt;o.add(g),c(me=>/^Shorts_seat/.test(me)).forEach(me=>g.attach(me)),t(g,null);for(let me of[u,f,g])me.traverse(_e=>{_e.isMesh&&(_e.castShadow=_e.receiveShadow=!0)});let v=cn(1,0,0),m=cn(0,-1,0),x=[1,-1].map(me=>{let _e=g1(me),ut=me>0?"R":"L",U=Te=>c(P=>Te.test(P)&&P.endsWith("_"+ut)),ne=cn(1,0,.25*me),ue=cn(-.3,-1,.6*me),ve=Yd(_e.hip,_e.ankle,ne),le=Yd(_e.shoulder,_e.hand,ue);return{s:me,j:_e,kneePole:ne,elbowPole:ue,thigh:h(_e.hip,_e.knee,ve,U(/^Shorts_leg/)),shin:h(_e.knee,_e.ankle,ve,[...U(/^Knee/),...U(/^Shin/),...U(/^Sock/)]),foot:h(_e.ankle,_e.ankle.clone().add(v),m.clone().negate(),[...U(/^Shoe/),...U(/^Sole/)]),upper:h(_e.shoulder,_e.elbow,le,U(/^Upper_arm/)),fore:h(_e.elbow,_e.hand,le,[...U(/^Forearm/),...U(/^Hand/)]),thighLen:_e.hip.distanceTo(_e.knee),shinLen:_e.knee.distanceTo(_e.ankle),upperLen:_e.shoulder.distanceTo(_e.elbow),foreLen:_e.elbow.distanceTo(_e.hand),down:0,ankle:_e.ankle.clone()}}),[p,y]=x;function b(me,_e,ut,U=o){let ne=new bt;ne.position.copy(me),U!==o&&ne.position.sub(U.position),U.add(ne);let ue=new st(new $t(..._e).translate(...ut),n);return ue.castShadow=!0,ne.add(ue),ne}let T=s??o,w=b(cn(.4,1.31,-.2),[.022,.018,.17],[0,0,-.085],T),I=b(cn(.4,1.31,.2),[.022,.018,.17],[0,0,.085],T),_=b(cn(-.1,.44,-.27),[.19,.02,.022],[.095,0,0]),S=b(cn(-.12,.43,.27),[.2,.02,.022],[.1,0,0]),R=cn(0,0,0),C=cn(0,0,0);function F(me,_e,ut,U,ne,ue){let ve=me.distanceTo(_e),le=1;ve>(ut+U)*.999&&(le=Math.min(ue,ve/((ut+U)*.999)));let Te=ut*le,P=U*le;ve=Math.min(Math.max(ve,Math.abs(Te-P)+1e-4),(Te+P)*.9999);let M=R.copy(_e).sub(me).normalize(),q=Yd(me,_e,ne),oe=(Te*Te+ve*ve-P*P)/(2*Te*ve),fe=Math.sqrt(Math.max(0,1-oe*oe));C.copy(me).addScaledVector(M,Te*oe).addScaledVector(q,Te*fe);let ye=me.clone().addScaledVector(M,ve);return{mid:C.clone(),end:ye,bend:q,k:le}}let N=1,O=-1,L=!0,D=0,k=0,X=0,K=0,se=0,ae=0,te=0,Le=0,j=0,re=null,B=0,J=0,ee=0,we=0,Ie=0,Be=2,nt=0,ze=cn(0,0,0),je=cn(0,0,0);function mt(me,_e,ut){return ze.set(me,0,_e),r.localToWorld(ze),ze.y=i.height(ze.x,ze.z)+.097+ut,o.worldToLocal(je.copy(ze)).clone()}function et(me,{speed:_e,gas:ut,steer:U,lean:ne=0,rise:ue=0}){nt+=me;let ve=Math.abs(_e),le=me?(_e-B)/me:0;B=_e;let Te=_e<-.05||ut<0&&ve<.05,P=!1;O<0&&(N<5&&ut>0&&_e>fh[N-1]?(L=!0,O=0):N>1&&_e<fh[N-2]*.7&&(L=!1,O=0));let M=0,q=0;if(O>=0){O+=me/y1;let he=O;M=Xd(0,.25,he)*(1-Xd(.72,1,he)),q=Math.sin(Math.PI*Math.min(1,Math.max(0,(he-.22)/.48)))*(L?1:-1),he>=.5&&!D&&(N+=L?1:-1,D=1,P=!0),he>=1&&(O=-1,D=0)}X=Vs(X,Te||ve<.3&&ut<=0?1:M,18,me);let oe=N>1?fh[N-2]*.6:0,fe=fh[N-1]??10.5,ye=Te||ve<.3?.08:Math.min(1.15,Math.max(0,(ve-oe)/(fe-oe)))*(1-.55*M)+.08;k=Vs(k,ut<0&&_e>.05?1:0,16,me);let be=!Te&&(ut<=0&&ve<.9||ve<.3)&&!(ut>0&&ve>.5);y.down=Vs(y.down,Te||be?1:0,9,me),p.down=Vs(p.down,Te?1:0,9,me),Te&&(K+=Math.max(0,-_e)*me/.72*Math.PI*2);for(let he of x){let{s:Ze,j:Je}=he,dt=Ze<0,G=Je.ankle.clone(),pe=dt?q*.4:-.22*k;G.y+=dt?q>0?.06*q:.035*q:-.03*k;let Q=G,Re=pe;if(he.down>.001){let Se=-.04,$e=0;if(Te){let xt=K+(dt?0:Math.PI);Se=-.06-.17*Math.cos(xt),$e=Math.max(0,-Math.sin(xt))*.08}let St=mt(Se,.4*Ze,$e);Q=G.lerp(St,he.down),Re=pe*(1-he.down)}let ge=Je.hip,de=F(ge,Q,he.thighLen,he.shinLen,he.kneePole,1.28);d(he.thigh,ge,de.mid,de.bend,de.k),d(he.shin,de.mid,de.end,de.bend,de.k),he.foot.position.copy(de.end),he.foot.rotation.set(0,0,Re)}_.rotation.z=q>0?.4*q:.3*q,S.rotation.z=-.25*k;let ie=ht.clamp(le*.028,-.32,.16);ae+=((ie-se)*70-ae*9)*me,se+=ae*me,te=Vs(te,Te?-.42:0,5,me),j=Vs(j,Te?-.1:-se*.6,8,me);let ce=Xd(1,3.5,ve);J=Vs(J,ne*(.22*ce-.45*(1-ce)),6,me),me&&(we+=(-ee*170-we*10-ue*9)*me+(Math.random()-.5)*ve*.02*me*60,ee=ht.clamp(ee+we*me,-.035,.035));let Ce=Math.sin(nt*1.8)*.014*(1-ce);ve<.2&&!Te?(Be-=me)<=0&&(Ie=Ie?0:[-.75,.6,-.35,.8][Math.floor(Math.random()*4)],Be=Ie?1+Math.random():2+Math.random()*3):Ie=0,Le=Vs(Le,Te?-1.15:U*.4+Ie,Te||Ie?4:6,me),u.position.y=dh.y+ee,u.rotation.set(J,te,se+Ce),f.rotation.set(-(ne+J)*.7,Le,j-Ce*.5),u.updateMatrix();for(let he of x){let{s:Ze,j:Je}=he,dt=Je.shoulder.clone().sub(dh).applyMatrix4(new Ke().makeRotationFromEuler(u.rotation)).add(u.position),G=Ze<0?X:k,pe=Je.hand.clone();pe.x-=.025*G,s&&pe.sub(s.position).applyQuaternion(s.quaternion).add(s.position);let Q=F(dt,pe,he.upperLen,he.foreLen,he.elbowPole,1.12);d(he.upper,dt,Q.mid,Q.bend,Q.k),d(he.fore,Q.mid,Q.end,Q.bend,Q.k)}w.rotation.y=.34*X,I.rotation.y=-.34*k;let Ne=[y.down,p.down,se,ae,te,Le,j,X,k,q,J,ee,s?.quaternion.y??0].map(he=>he.toFixed(3)).join(),Me=Ne!==re;return re=Ne,{busy:Me,clunk:P,rpm:ye,gear:N,drive:1-.85*M,brake:k,lean:-.13*(y.down-p.down)}}return{update:et,get gear(){return N},get shifting(){return O>=0}}}var Zt=1024;function fg(r,e,t,n){let{x0:i,x1:s,z0:o,z1:a}=t,c=new ei(i,s,-o,-a,.1,400);c.position.set(0,200,0),c.rotation.x=-Math.PI/2,c.updateMatrixWorld();let l=new dn({vertexShader:`varying float vY;
   void main(){
    vec4 w=vec4(position,1.);
    #ifdef USE_INSTANCING
     w=instanceMatrix*w;
    #endif
    w=modelMatrix*w;vY=w.y;gl_Position=projectionMatrix*viewMatrix*w;
   }`,fragmentShader:`varying float vY;
   void main(){float h=clamp(vY,0.,255.);gl_FragColor=vec4(floor(h)/255.,fract(h),0.,1.);}`,side:nn}),h=new Nn(Zt,Zt),d={override:e.overrideMaterial,target:r.getRenderTarget(),shadow:r.shadowMap.autoUpdate,bg:e.background,fog:e.fog,clear:r.getClearColor(new ke),alpha:r.getClearAlpha()},u=n.filter(y=>y.visible);u.forEach(y=>y.visible=!1),Object.assign(e,{overrideMaterial:l,background:null,fog:null}),r.shadowMap.autoUpdate=!1,r.setRenderTarget(h),r.setClearColor(0,0),r.clear(),r.render(e,c);let f=new Uint8Array(Zt*Zt*4);r.readRenderTargetPixels(h,0,0,Zt,Zt,f),Object.assign(e,{overrideMaterial:d.override,background:d.bg,fog:d.fog}),r.shadowMap.autoUpdate=d.shadow,r.setRenderTarget(d.target),r.setClearColor(d.clear,d.alpha),u.forEach(y=>y.visible=!0),h.dispose(),l.dispose();let g=new Float32Array(Zt*Zt);for(let y=0;y<Zt*Zt;y++)g[y]=f[y*4]+f[y*4+1]/255;let v=1,m=new Float32Array(Zt*Zt);for(let[y,b,T]of[[g,m,1],[m,g,Zt]])for(let w=0;w<Zt*Zt;w++){let I=T===1?w%Zt:Math.floor(w/Zt),_=y[w];for(let S=-v;S<=v;S++)I+S<0||I+S>=Zt||(_=Math.min(_,y[w+S*T]));b[w]=_}function x(y,b){let T=Math.floor((y-i)/(s-i)*Zt),w=Math.floor((a-b)/(a-o)*Zt);return T<0||w<0||T>=Zt||w>=Zt?0:g[w*Zt+T]}function p(y,b,T,w,I,_){let S=Math.sin(w),R=Math.cos(w),C=Math.tan(I);for(let F=.4;F<46;F+=F<8?.25:.6){let N=x(y+S*F,T+R*F)-b;N>0&&(C=Math.max(C,N/F))}return Math.min(_,Math.atan(C)+(C>Math.tan(I)?.05:0))}return{height:x,clearAngle:p}}function pg(r,e,t,n,i,s=0){r=r.toNonIndexed(),s&&r.rotateZ(s),r.translate(e,t,n);let o=new ke(i),a=r.attributes.position.count,c=new Float32Array(a*3);for(let l=0;l<a;l++)c.set([o.r,o.g,o.b],l*3);return r.setAttribute("color",new jt(c,3)),r.deleteAttribute("uv"),r}var Jt=(r,e,t,n,i,s,o,a)=>pg(new $t(r,e,t),n,i,s,o,a),ph=(r,e,t,n,i,s)=>pg(new as(r,e,4),t,n,i,s),_1={tabby:["#d9893b","#a8551f","#f3dcc0"],calico:["#f2ece2","#d27a33","#2b2522"],tuxedo:["#242222","#242222","#f4f1ea"],grey:["#8d8c8a","#5f5e5c","#dcdad5"]},b1={tan:["#c99a5c","#2a2420","#ecd6b0"],black:["#2a2725","#1d1b1a","#c9a678"],white:["#efe8da","#c58a4a","#f7f2e8"]};function M1(r,e){let[t,n,i]=e,s="#1b1a18",o=[],a=[[],[]],c=[];if(r==="cat"){o.push(Jt(.46,.18,.2,0,.27,0,t),Jt(.3,.05,.16,-.02,.18,0,i),Jt(.09,.181,.205,.06,.27,0,n),Jt(.09,.181,.205,-.12,.27,0,n)),o.push(Jt(.18,.16,.18,.29,.4,0,t),Jt(.07,.06,.12,.39,.36,0,i),Jt(.012,.03,.03,.381,.43,-.05,s),Jt(.012,.03,.03,.381,.43,.05,s)),o.push(ph(.045,.08,.28,.51,-.055,n),ph(.045,.08,.28,.51,.055,n));for(let[p,y,b]of[[.15,-.065,0],[-.16,.065,0],[.15,.065,1],[-.16,-.065,1]])a[b].push(Jt(.055,.2,.055,p,.1,y,b?i:t),Jt(.06,.03,.07,p+.01,.015,y,i));c.push(Jt(.04,.04,.36,0,0,0,n))}else{o.push(Jt(.62,.24,.25,0,.43,0,t),Jt(.42,.06,.2,0,.31,0,i),Jt(.2,.24,.27,.22,.47,0,t)),o.push(Jt(.22,.2,.2,.42,.62,0,t),Jt(.13,.1,.12,.56,.57,0,i),Jt(.03,.04,.06,.63,.6,0,s)),o.push(Jt(.012,.035,.035,.531,.66,-.06,s),Jt(.012,.035,.035,.531,.66,.06,s)),o.push(ph(.05,.12,.4,.77,-.065,n===t?t:n),ph(.05,.12,.4,.77,.065,n===t?t:n));for(let[p,y,b]of[[.22,-.08,0],[-.22,.08,0],[.22,.08,1],[-.22,-.08,1]])a[b].push(Jt(.08,.32,.08,p,.16,y,t),Jt(.09,.04,.1,p+.01,.02,y,i));c.push(Jt(.05,.05,.3,0,0,0,t))}let l=new Ot({vertexColors:!0,roughness:.85,flatShading:!0}),h=p=>{let y=new st(po(p),l);return y.castShadow=!0,y.receiveShadow=!0,y},d=new bt,u=new bt,f=h(a[0]),g=h(a[1]),v=h(o),m=new bt,x=h(c);return x.position.set(0,0,0),x.rotation.y=Math.PI/2,x.position.x=-.15,m.add(x),m.position.set(r==="cat"?-.22:-.3,r==="cat"?.32:.52,0),u.add(v,m),d.add(u,f,g),{root:d,torso:u,legA:f,legB:g,tail:m}}var S1=[["cat","tabby",-31,1.4],["cat","tuxedo",-12,1.3],["dog","tan",2,5.2],["cat","grey",-96,13.6],["dog","black",-92,22.3],["cat","calico",-112,-9],["dog","white",-8,9.4],["dog","tan",-56,24],["cat","tabby",26,18],["cat","calico",-74,26],["dog","black",22,8.5],["cat","grey",-58,13],["dog","white",121,128],["cat","tuxedo",35,129.5],["dog","tan",96,118.6]];function mg({scene:r,ground:e,free:t}){let n=new bt;n.name="Strays",r.add(n);let i=[];for(let[c,l,h,d]of S1){let u=h,f=d;for(let m=0;!t(u,f)&&m<6;m+=.5)for(let x=0;x<6.28&&!t(u,f);x+=.5)u=h+Math.cos(x)*m,f=d+Math.sin(x)*m;if(!t(u,f))continue;let g=M1(c,(c==="cat"?_1:b1)[l]);n.add(g.root);let v=c==="cat";i.push({...g,cat:v,home:[u,f],x:u,z:f,y:0,vx:0,vz:0,vy:0,heading:Math.random()*6.28,state:"sit",timer:1+Math.random()*4,target:null,gait:Math.random()*6,r:v?.22:.32,walk:v?.55:.75,run:v?2.6:2.2,roam:v?3.5:5,seed:Math.random()*100}),g.root.position.set(u,e.height(u,f),f)}let s=c=>{for(let l=0;l<8;l++){let h=Math.random()*6.28,d=Math.random()*c.roam,u=c.home[0]+Math.cos(h)*d,f=c.home[1]+Math.sin(h)*d;if(t(u,f))return[u,f]}return c.home};function o(c,l,h,d){let u=Math.cos(h),f=-Math.sin(h),g=d<-.02?-1:1,v=null;for(let m of i){let x=m.x-c,p=m.z-l,y=(x*u+p*f)*g,b=Math.abs(x*f-p*u);if(y>0&&y<6&&b<.55+m.r){let T=y-(g>0?.8:.75)-m.r;(v===null||T<v)&&(v=T)}}return v}function a(c,{x:l,z:h},d,u,f,g){if(!c)return!1;let v=!1,m=Math.cos(u),x=-Math.sin(u);for(let p of i){let y=p.x-l,b=p.z-h,T=Math.hypot(y,b);if(T>40&&p.state!=="flee")continue;v=!0,p.timer-=c;let w=d>1.2&&T<5&&y*m+b*x>0,I=f>0&&T<2.6;(w||I)&&p.state!=="flee"&&(p.state="flee",p.timer=1.2+Math.random()*.8,p.cat&&p.y<.01&&(p.vy=1.6)),p.timer<=0&&(p.state==="flee"||p.state==="walk"||p.state==="visit"?(p.state="sit",p.timer=2+Math.random()*5):!p.cat&&T<6&&Math.abs(d)<.2&&Math.random()<.5?(p.state="visit",p.timer=4):(p.state="walk",p.target=s(p),p.timer=6));let _=0,S=0;if(p.state==="flee"){let re=p.run/Math.max(T,.01);_=y*re,S=b*re}else if(p.state==="walk"){let re=p.target[0]-p.x,B=p.target[1]-p.z,J=Math.hypot(re,B);J<.3?p.timer=0:(_=re/J*p.walk,S=B/J*p.walk)}else p.state==="visit"&&T-1.9>.1&&(_=-y/T*p.walk,S=-b/T*p.walk);for(let re of i){if(re===p)continue;let B=p.x-re.x,J=p.z-re.z,ee=Math.hypot(B,J),we=p.r+re.r+.15;ee<we&&ee>1e-4&&(_+=B/ee*(we-ee)*6,S+=J/ee*(we-ee)*6)}let R=p.state==="flee"?9:3;p.vx+=ht.clamp(_-p.vx,-R*c,R*c),p.vz+=ht.clamp(S-p.vz,-R*c,R*c);let C=ht.clamp(y*m+b*x,-.75,.8),F=l+m*C,N=h+x*C,O=p.x-F,L=p.z-N,D=Math.hypot(O,L),k=.42+p.r;if(D<k){let re=D>1e-4?O/D:-x,B=D>1e-4?L/D:m;p.x=F+re*k,p.z=N+B*k,p.vx=re*1.6+m*d*.5,p.vz=B*1.6+x*d*.5,p.y<.01&&(p.vy=1.3),p.state="flee",p.timer=1}let X=p.x+p.vx*c,K=p.z+p.vz*c;t(X,K)?(p.x=X,p.z=K):t(X,p.z)?(p.x=X,p.vz*=-.3):t(p.x,K)?(p.z=K,p.vx*=-.3):(p.vx*=-.4,p.vz*=-.4,p.state==="walk"&&(p.timer=0)),p.vy-=9.8*c,p.y=Math.max(0,p.y+p.vy*c),p.y===0&&(p.vy=0);let se=Math.hypot(p.vx,p.vz);if(se>.08)p.heading+=Math.atan2(Math.sin(Math.atan2(-p.vz,p.vx)-p.heading),Math.cos(Math.atan2(-p.vz,p.vx)-p.heading))*Math.min(1,c*8);else if(p.state==="visit"){let re=Math.atan2(-(h-p.z),l-p.x);p.heading+=Math.sin(re-p.heading)*Math.min(1,c*3)}p.gait+=c*(se*(p.cat?14:11));let ae=Math.min(se/p.walk,1.6)*(p.cat?.05:.07),te=Math.min(se/p.walk,1.4)*(p.cat?.025:.035);p.legA.position.set(Math.sin(p.gait)*ae,Math.max(0,Math.cos(p.gait))*te,0),p.legB.position.set(-Math.sin(p.gait)*ae,Math.max(0,-Math.cos(p.gait))*te,0);let Le=p.state==="sit"||p.state==="visit"&&se<.1,j=g+p.seed;p.torso.rotation.z=ht.damp(p.torso.rotation.z,Le?.32:0,6,c),p.torso.position.y=ht.damp(p.torso.position.y,Le?p.cat?-.06:-.1:Math.abs(Math.sin(p.gait))*.012,6,c),p.tail.rotation.set(0,p.cat?Math.sin(j*1.3)*.45:Math.sin(j*(p.state==="visit"?16:6))*.6,p.cat?-.9-Math.sin(j*.7)*.2:-1.1),p.root.position.set(p.x,e.height(p.x,p.z)+p.y,p.z),p.root.rotation.y=p.heading}return v}return{group:n,list:i,ahead:o,step:a}}var yg="two-shores:race-top5",w1=1.1,Da=[-26,9],T1=new URLSearchParams(location.search).get("api")??"https://api.byhenrytsai.com",mh=r=>/^[A-Z]{2}$/.test(r)&&r!=="XX"?String.fromCodePoint(...[...r].map(e=>127462+e.charCodeAt(0)-65)):"\u{1F3F3}",jd=r=>{try{return new Intl.DisplayNames([ct("en","zh-Hant")],{type:"region"}).of(r)}catch{return r}};async function gg(r,e){let t=await fetch(T1+r,e?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}:{});if(!t.ok)throw new Error(t.status+" "+await t.text());return t.json()}function A1(r){let e=r.length,t=[];for(let n=0;n<e;n++){let i=r[(n+e-1)%e],s=r[n],o=r[(n+1)%e],a=r[(n+2)%e];for(let c=0;c<12;c++){let l=c/12;t.push([0,1].map(h=>.5*(2*s[h]+(-i[h]+o[h])*l+(2*i[h]-5*s[h]+4*o[h]-a[h])*l*l+(-i[h]+3*s[h]-3*o[h]+a[h])*l*l*l)))}}return t}var E1=r=>`${Math.floor(r/60)}:${(r%60).toFixed(2).padStart(5,"0")}`,xg=()=>{try{let r=JSON.parse(localStorage.getItem(yg));return Array.isArray(r)?r.filter(e=>typeof e?.t=="number"):[]}catch{return[]}};function vg(r,e,t,n){let i=document.createElement("canvas");i.width=i.height=r;let s=i.getContext("2d"),o=r/e;for(let c=0;c<e;c++)for(let l=0;l<e;l++)s.fillStyle=(c+l)%2?t:n,s.fillRect(c*o,l*o,o,o);let a=new ss(i);return a.colorSpace=Vt,a}var Sr=(r,e,t)=>{let n=document.createElement(r);return e&&(n.style.cssText=e),t&&(n.textContent=t),n};function _g({scene:r,world:e,ground:t,host:n,say:i,moveTo:s}){let o=e.islands[0].track,a=A1(o.ctrl),c=a.length,l=o.start*12,h=3,d=U=>{let ne=a[(U+c-1)%c],ue=a[(U+1)%c],ve=Math.hypot(ue[0]-ne[0],ue[1]-ne[1]);return[(ue[0]-ne[0])/ve,(ue[1]-ne[1])/ve]},u=0;for(let U=0;U<c;U++){let ne=a[U],ue=a[(U+1)%c];u+=ne[0]*ue[1]-ue[0]*ne[1]}let f=U=>{let[ne,ue]=d(U);return u>0?[ue,-ne]:[-ue,ne]},g=new bt;g.position.set(Da[0],t.height(...Da)+.025,Da[1]),r.add(g);let v=new st(new _n(2.6,2.6),new Ot({map:vg(256,8,"#1d1f22","#f1ece0"),roughness:.8}));v.rotation.x=-Math.PI/2,v.receiveShadow=!0,g.add(v);let m=new st(new _n(2.6,2.6),new an({color:15254074,transparent:!0,opacity:.55,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.y=.006,m.scale.set(1,.001,1),g.add(m);let x=new st(new os(.035,.035,2.2,6),new Ot({color:9277324}));x.position.set(1.2,1.1,-1.2),x.castShadow=!0,g.add(x);let p=new st(new _n(.7,.46),new Ot({map:vg(64,4,"#1d1f22","#f1ece0"),side:nn}));p.position.set(1.55,1.95,-1.2),g.add(p);let y=document.createElement("canvas");y.width=512,y.height=440;let b=new ss(y);b.colorSpace=Vt;let T=new bt,[w,I]=a[l],[_,S]=f(l),[R,C]=d(l),F=w-_*5.4+R*4,N=I-S*5.4+C*4;T.position.set(F,t.height(F,N),N),T.rotation.y=Math.atan2(_,S);let O=new st(new _n(4.2,3.61),new an({map:b,toneMapped:!1}));O.position.y=3.25,T.add(O);let L=new st(new $t(4.4,3.81,.12),new Ot({color:2898485}));L.position.set(0,3.25,-.07),L.castShadow=!0,T.add(L);for(let U of[-1.8,1.8]){let ne=new st(new $t(.12,1.4,.12),new Ot({color:7172204}));ne.position.set(U,.7,-.07),ne.castShadow=!0,T.add(ne)}r.add(T);let D=null;function k(U=-1){let ne=y.getContext("2d"),ue=D?D.top:xg();ne.fillStyle="#183029",ne.fillRect(0,0,512,440),ne.strokeStyle="#e8c23a",ne.lineWidth=8,ne.strokeRect(8,8,496,424),ne.fillStyle="#f3e9d6",ne.textAlign="center",ne.font='bold 44px "PingFang TC","Heiti TC",sans-serif',ne.fillText("\u74B0\u53F0\u8CFD\u8ECA \u6392\u884C\u699C",256,68),ne.font='21px "Helvetica Neue",sans-serif',ne.fillStyle="#c9bfa6",ne.fillText(D?"ROUND-TAIWAN \xB7 WORLD TOP 5":"ROUND-TAIWAN \xB7 TOP 5 ON THIS DEVICE",256,102);for(let ve=0;ve<5;ve++){let le=158+ve*48,Te=ue[ve];ve===U&&(ne.fillStyle="#e8c23a40",ne.fillRect(30,le-36,452,46)),ne.fillStyle=ve===0&&Te?"#e8c23a":"#f3e9d6",ne.font="bold 38px ui-monospace,Menlo,monospace",ne.textAlign="left",ne.fillText(`${ve+1}.`,48,le),Te?.cc&&(ne.font='34px "Apple Color Emoji","Segoe UI Emoji",sans-serif',ne.fillText(mh(Te.cc),112,le),ne.font="bold 24px ui-monospace,Menlo,monospace",ne.fillText(Te.cc==="XX"?"":Te.cc,160,le-4)),ne.font="bold 38px ui-monospace,Menlo,monospace",ne.textAlign="right",ne.fillText(Te?`${Te.t.toFixed(2)} s`:"\u2014",462,le)}if(D){ne.textAlign="center",ne.fillStyle="#c9bfa6",ne.font='22px "PingFang TC","Helvetica Neue",sans-serif';let ve=D.country,le=ve==="XX"?"\u4F60\u7684\u570B\u5BB6 Your country":`${mh(ve)} ${jd(ve)}`;ne.fillText(D.best?`${le} \u6700\u4F73 best ${D.best.t.toFixed(2)} s`:`${le}\uFF1A\u9084\u6C92\u6709\u7D00\u9304 \xB7 no laps yet`,256,412)}b.needsUpdate=!0}let X=()=>gg("/api/leaderboard").then(U=>{D=U,k()}).catch(U=>console.warn("leaderboard offline:",U.message));X(),k();let K='position:absolute;left:50%;transform:translateX(-50%);z-index:5;font-family:"PingFang TC","Helvetica Neue",sans-serif',se=Sr("div",K+";top:34%;background:#f8f4eb;border:1px solid #78786c;border-top:4px solid #e8c23a;border-radius:8px;padding:18px 22px;text-align:center;box-shadow:0 8px 30px #0005;color:#263830;min-width:280px");se.setAttribute("role","dialog"),se.hidden=!0;let ae=Sr("button","background:#25483e;color:#fff5dc;border-color:#557467;margin-right:8px"),te=Sr("button",""),Le=Sr("div","font-size:20px;font-weight:600;margin-bottom:6px"),j=Sr("div","font-size:13px;margin-bottom:14px");se.append(Le,j,ae,te),Fa(()=>{se.setAttribute("aria-label",ct("Race","\u74B0\u53F0\u8CFD\u8ECA")),ae.textContent=ct("Start (E)","\u958B\u59CB (E)"),te.textContent=ct("No (Esc)","\u4E0D\u8981 (Esc)"),Le.textContent=ct("\u{1F3C1} Race round Taiwan?","\u{1F3C1} \u8981\u958B\u59CB\u74B0\u53F0\u8CFD\u8ECA\u55CE\uFF1F"),j.textContent=ct("One lap of the island \xB7 the best 5 times go on the board","\u7E5E\u5CF6\u4E00\u5708 \xB7 \u524D 5 \u540D\u4E0A\u6392\u884C\u699C")});let re=Sr("div",K+";top:28%;font-size:88px;font-weight:800;color:#fff5dc;text-shadow:0 4px 18px #000a;pointer-events:none;white-space:nowrap");re.hidden=!0;let B=Sr("div",K+";top:120px;background:#1c2124e6;color:#f3e9d6;padding:8px 16px;border-radius:20px;font:600 18px ui-monospace,Menlo,monospace;pointer-events:none");B.hidden=!0,n.append(se,re,B);let J="idle",ee=0,we=!0,Ie=0,Be=0,nt=0,ze=0,je=0,mt=(U,ne,ue,ve)=>{let le=ue,Te=1e9;for(let P=-ve;P<=ve;P++){let M=(ue+P+c)%c,q=(a[M][0]-U)**2+(a[M][1]-ne)**2;q<Te&&(Te=q,le=M)}return[le,Math.sqrt(Te)]};function et(){se.hidden=!0,J="count",Be=3.4,Ie=0,ze=0,nt=(l-h+c)%c,X();let[U,ne]=a[nt],[ue,ve]=d(nt);s(U,ne,Math.atan2(-ve,ue)),re.style.fontSize="88px",re.hidden=!1,B.hidden=!1,B.textContent="\u23F1 0:00.00"}function me(){se.hidden=!0,J="idle"}function _e(U){J="idle",re.hidden=!0,B.hidden=!0,se.hidden=!0,U&&i(U,2600)}function ut(){let U={t:+Ie.toFixed(2),at:Date.now()},ne=[...xg(),U].sort((le,Te)=>le.t-Te.t),ue=ne.indexOf(U);try{localStorage.setItem(yg,JSON.stringify(ne.slice(0,5)))}catch{}D||k(ue<5?ue:-1),J="done",je=4.5,re.style.fontSize="54px",re.textContent=`\u{1F3C1} ${U.t.toFixed(2)} s`,re.hidden=!1;let ve=()=>{i(ue===0?ct("\u{1F3C6} New record!","\u{1F3C6} \u65B0\u7D00\u9304\uFF01"):ue<5?ct(`No. ${ue+1} on the board`,`\u7B2C ${ue+1} \u540D`):ct("Finished. Have another go?","\u5B8C\u6210\uFF01\u518D\u8A66\u4E00\u6B21\uFF1F"),4200)};gg("/api/times",{t:U.t}).then(le=>{D=le,k(le.rank<=5?le.rank-1:-1);let Te=le.country,P=Te==="XX"?"":" \xB7 "+ct(`${mh(Te)} No. ${le.countryRank} in ${jd(Te)}`,`${mh(Te)} ${jd(Te)}\u7B2C ${le.countryRank} \u540D`);i(le.rank===1?ct("\u{1F3C6} World record!","\u{1F3C6} \u4E16\u754C\u7B2C\u4E00\uFF01")+P:ct(`\u{1F30F} World No. ${le.rank}`,`\u{1F30F} \u4E16\u754C\u7B2C ${le.rank} \u540D`)+P,5200)}).catch(()=>{D&&k(),ve()})}return ae.onclick=et,te.onclick=me,{rect:(()=>{let U=T.rotation.y,ne=2.2*Math.abs(Math.cos(U))+.1,ue=2.2*Math.abs(Math.sin(U))+.1;return[F-ne,F+ne,N-ue,N+ue]})(),board:y,get racing(){return J==="count"||J==="race"},get frozen(){return J==="count"||J==="ask"},key(U){return J==="ask"?U==="e"||U==="enter"?(et(),!0):U==="escape"?(me(),!0):["w","a","s","d"].includes(U):this.racing&&U==="escape"?(_e(ct("Race abandoned","\u5DF2\u96E2\u958B\u8CFD\u8ECA")),!0):!!(this.racing&&U==="r")},cancel(){J!=="idle"&&_e()},bearing(U,ne){if(!this.racing)return null;let[ue,ve]=f(mt(U,ne,nt,8)[0]);return Math.atan2(ue,ve)},step(U,{x:ne,z:ue,pace:ve,gas:le}){if(J==="idle"){let M=Math.abs(ne-Da[0])<1.4&&Math.abs(ue-Da[1])<1.4;M||(we=!0);let q=M&&we&&ve<.35&&le<=0?Math.min(1,ee+U/w1):Math.max(0,ee-U*2);return q===ee?!1:(ee=q,m.scale.set(1,Math.max(ee,.001),1),m.position.z=1.3*(1-ee),ee>=1&&(ee=0,m.scale.set(1,.001,1),we=!1,J="ask",se.hidden=!1,ae.focus()),!0)}if(J==="ask")return!1;if(J==="done")return(je-=U)<=0&&(re.hidden=!0,B.hidden=!0,J="idle"),!1;if(J==="count"){Be-=U;let M=Math.ceil(Be-.4);return re.textContent=M>0?String(M):"GO!",Be<=.4&&(J="race",Ie=0),!0}Be>-1&&(Be-=U,Be<=0&&!re.hidden&&(re.hidden=!0)),Ie+=U,B.textContent="\u23F1 "+E1(Ie);let[Te,P]=mt(ne,ue,nt,6);if(P<9){let M=(Te-nt+c)%c;M>0&&M<c/2&&(ze+=M,nt=Te)}return ze>=c+h?ut():P>28&&_e(ct("Too far off the course","\u96E2\u958B\u8CFD\u9053\u592A\u9060")),!0}}}var C1="varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",R1=`uniform float uProgress,uRing,uWave,uFade,uSweep;varying vec2 vP;
float grid(vec2 p){vec2 g=abs(fract(p-.5)-.5)/fwidth(p);return 1.-min(min(g.x,g.y),1.);}
void main(){
 float r=length(vP);
 if(uSweep>.5&&r<uRing-.03)discard;
 float wave=uWave<0.?0.:exp(-abs(r-uWave)*3.)*max(0.,1.-uWave/9.);
 float g=grid(vP/2.)*(.07+wave*.5)*smoothstep(30.,3.,r-uSweep*uRing);
 float dots=(1.-smoothstep(.05,.09,length(fract(vP/2.+.5)-.5)*2.))*.18*smoothstep(30.,3.,r-uSweep*uRing);
 float a=fract(atan(vP.x,vP.y)/6.2831853+.5);
 float d=abs(r-uRing),band=1.-smoothstep(.03,.03+fwidth(r)*1.5,d);
 float lit=uSweep>.5?1.:step(a,uProgress);
 vec3 col=vec3(.62,.68,.74)*(g+dots)+vec3(1.,.70,.42)*(band*(.12+.88*lit)+exp(-d*5.)*.45*lit);
 gl_FragColor=vec4(col*uFade,1.);
}`;function bg(){let r={uProgress:{value:0},uRing:{value:2.6},uWave:{value:-1},uFade:{value:1},uSweep:{value:0}},e=new st(new _n(160,160).rotateX(-Math.PI/2),new dn({uniforms:r,vertexShader:C1,fragmentShader:R1,transparent:!0,blending:ur,depthWrite:!1,toneMapped:!1}));return e.position.y=.01,e.renderOrder=-1,{mesh:e,uniforms:r,ripple(){r.uWave.value<0&&(r.uWave.value=0)},step(t){r.uWave.value>=0&&(r.uWave.value+=t*10,r.uWave.value>9&&(r.uWave.value=-1))}}}function Mg({height:r=15,gravity:e=34,delay:t=.35,still:n=!1,onLand:i}={}){let s=0,o=n?"rest":"wait",a=0,c=n?0:r,l=0,h=0;return{get drop(){return c},get resting(){return o==="rest"},step(d){s+=d,o==="wait"&&s>t&&(o="fall"),o==="fall"&&(a-=e*d,c+=a*d,c<=0&&(c=0,h+=a*.045,i?.(),a<-4?a*=-.27:(a=0,o="rest"))),h+=(-l*260-h*13)*d,l=Math.max(-.22,l+h*d)},land(){c=0,a=0,o="rest"},pose(d,u,f,g){d.position.set(u,f+c,g),d.rotation.set(0,c/r*2.6,0),d.scale.set(1-l*.45,1+l,1-l*.45)}}}var Kd=(r,e)=>Math.max(r<650?9.4:14.9,(r<650?12.4:21.5)*e/r),bo={uReveal:{value:0},uRevealAt:{value:new lt}},Tg=5e4;function Ag(r,e){let t=new Set;e.traverse(o=>t.add(o));let n=o=>o.material?[o.material].flat():[],i=new Set;r.traverse(o=>{t.has(o)||n(o).forEach(a=>i.add(a))}),e.traverse(o=>{n(o).some(a=>i.has(a))&&(o.material=Array.isArray(o.material)?o.material.map(a=>a.clone()):o.material.clone())});let s=/void\s+main\s*\(\s*\)\s*\{/;for(let o of i){if(o.isRawShaderMaterial)continue;let a=o.onBeforeCompile,c=o.customProgramCacheKey;o.onBeforeCompile=(l,h)=>{a.call(o,l,h),Object.assign(l.uniforms,bo),l.vertexShader=l.vertexShader.replace(s,`varying vec3 vRevealW;
void main(){
 {vec4 w=vec4(position,1.);
 #ifdef USE_INSTANCING
  w=instanceMatrix*w;
 #endif
 vRevealW=(modelMatrix*w).xyz;}`);let d=l.fragmentShader.replace(s,`uniform float uReveal;uniform vec2 uRevealAt;varying vec3 vRevealW;
void main(){
 float revealD=distance(vRevealW.xz,uRevealAt);if(revealD>uReveal)discard;`),u=d.lastIndexOf("}");l.fragmentShader=d.slice(0,u)+` gl_FragColor.rgb+=vec3(1.,.5,.18)*smoothstep(.6,0.,uReveal-revealD)*step(uReveal,1e4)*.7;
`+d.slice(u)},o.customProgramCacheKey=()=>c.call(o)+"|reveal",o.needsUpdate=!0}bo.uReveal.value=Tg}var Zd=new ke(921876),gh=matchMedia("(prefers-reduced-motion: reduce)").matches,Sg=gh?.01:.7,I1=gh?.01:1.5,wg=r=>r<.5?4*r*r*r:1-(-2*r+2)**3/2;function Eg({renderer:r,scene:e,camera:t,sun:n,bike:i,at:s}){let[o,a,c]=s,l=new bt;l.position.set(o,a-.03,c),e.add(l);let h=bg(),d=h.uniforms;l.add(h.mesh);let u=new Set([i,l,n.target]),f=new Set;function g(){for(let ae of e.children)!u.has(ae)&&!ae.isLight&&ae.visible&&(ae.visible=!1,f.add(ae))}g();let v=Zd.clone(),m=null,x=new V(o,a+.55,c),p=Mg({still:gh,onLand:h.ripple}),y=.4+2.4,b=.6,T=2.3,w=!1,I=0,_=0,S=0,R=null,C=null,F=null,N=[0,0],O={active:!0,hold:g,progress(ae){_=Math.max(_,Math.min(ae,1))},reveal:X};function L(){let ae=r.domElement,te=ae.clientWidth,Le=ae.clientHeight;if(te===N[0]&&Le===N[1])return;N=[te,Le],r.setPixelRatio(Math.min(devicePixelRatio,1.65)),r.setSize(te,Le,!1);let j=Kd(te,Le);t.top=j/2,t.bottom=-j/2,t.left=-j*te/(2*Le),t.right=-t.left}function D(ae){if(I+=ae,p.step(ae),h.step(ae),p.pose(i,o,a,c),S+=(_-S)*Math.min(1,ae*6),d.uProgress.value=S,!w)y+=ae*(gh?0:.09);else{let te=I-C.t,Le=wg(Math.min(te/Sg,1)),j=ht.clamp((te-Sg*.75)/I1,0,1),re=wg(j);y=C.bearing+(R.bearing-C.bearing)*Le,b=C.elev+(R.elev-C.elev)*Le;let B=2.6+250*j*j;bo.uReveal.value=B,d.uRing.value=B,d.uFade.value=1-ht.smoothstep(j,.55,1),T=C.zoom+(1-C.zoom)*re,x.lerpVectors(C.focus,R.focus,Le),v.lerpColors(Zd,m??Zd,ht.smoothstep(j,.05,.7)),j>=1&&k()}}function k(){bo.uReveal.value=Tg,l.removeFromParent(),t.zoom=1,t.updateProjectionMatrix(),i.scale.set(1,1,1),i.position.y=a,m&&(e.background=m),O.active=!1,F()}function X(ae){return new Promise(te=>{F=te,R=ae;let Le=Math.atan2(Math.sin(ae.bearing-y),Math.cos(ae.bearing-y));y=ae.bearing-Le,C={t:I,bearing:y,elev:b,zoom:T,focus:x.clone()},bo.uRevealAt.value.set(o,c),bo.uReveal.value=2.6;for(let j of f)j.visible=!0;f.clear(),d.uSweep.value=1,w=!0,p.land()})}let K=0;function se(ae){if(!O.active)return;let te=K?Math.min((ae-K)/1e3,.05):0;if(K=ae,L(),D(te),!O.active)return;e.background!==v&&(m=e.background,e.background=v);let Le=50,j=Math.cos(b)*Le;t.position.set(x.x+Math.sin(y)*j,x.y+Math.sin(b)*Le,x.z+Math.cos(y)*j),t.lookAt(x),t.zoom=T,t.updateProjectionMatrix(),t.updateMatrixWorld(),n.target.position.copy(x),n.position.copy(x).add(new V(-4,10,8.5)),r.render(e,t),requestAnimationFrame(se)}return requestAnimationFrame(se),O}var wt=r=>document.getElementById(r),Kt=new jo,ln=wt("world"),[P1,L1]=Yt.australiaOffset,N1=Yt.split,[F1,D1]=Yt.islands,Ba=(r,e=0)=>r>=N1?[r+P1,e+L1]:[r,e],Mo=r=>r<68?0:1,Ua=(r,e)=>Math.abs(r-e)<.01,B1=(r,e)=>Ua(r[0],e[0])&&(Ua(r[0],57.2)||Ua(r[0],48.6))||r[0]>57.3&&e[0]>57.3&&r[1]>108&&r[1]<122&&e[1]>108&&e[1]<122||Ua(r[0],76.95)&&Ua(e[0],76.95),In=eg(),Cg=()=>{},$d=og({sound:In,onStart:()=>Cg()});async function U1(){let r=new Hl({canvas:ln,antialias:!0,alpha:!1,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=hr,r.toneMapping=fa,r.toneMappingExposure=1.16;let e=new ei(-12,12,7,-7,.1,220),t=new la(16769976,9732998,1.8),n=new lr(16768424,3);Kt.add(t,n,n.target),n.castShadow=!0,Object.assign(n.shadow.camera,{left:-15,right:15,top:14,bottom:-14,near:.1,far:60}),n.shadow.mapSize.set(2048,2048),n.shadow.normalBias=.025,n.shadow.bias=-15e-5;let i=new st(new _n(420,420),new Ot({color:5216160,roughness:.22,metalness:.05}));i.rotation.x=-Math.PI/2,i.position.y=-.2,i.receiveShadow=!0,Kt.add(i),Gd(i.material,{water:[0,0,.16]});let s=new Xl,o=(z,H)=>s.loadAsync(`./assets/${z}.glb`,H),a=hg(Yt),[{scene:c},{scene:l}]=await Promise.all([o("bike"),o("rider-henry")]),h=c.getObjectByName("Wolf125");h.add(...l.children),Kt.add(h);let d=Eg({renderer:r,scene:Kt,camera:e,sun:n,bike:h,at:[Yt.start[0],a.height(...Yt.start)+.03,Yt.start[1]]}),u=["two-shores","dexing-east-road","islands"],f=new Map,g=z=>H=>{f.set(z,[H.loaded,H.total||H.loaded*1.2]);let xe=0,Ge=0;for(let[Xe,tt]of f.values())xe+=Xe,Ge+=tt;let De=f.size<u.length?xe/Ge*f.size/u.length:xe/Ge;d.progress(De),$d.progress(De)},[{scene:v},{scene:m},{scene:x}]=await Promise.all(u.map(z=>o(z,g(z)))),p=new Map;for(let z of[v,m,x])z.traverse(H=>{if(!H.isMesh)return;let xe=H.material.name;p.has(xe)?H.material=p.get(xe):p.set(xe,H.material),xe==="Dexing road paint"&&Object.assign(H.material,{transparent:!1,alphaTest:.5})});let y={"Palm leaf":[.13,1.5,4],"Banana leaf":[.1,.8,2],"Banyan leaf":[.1,1.4,3],"Gum leaf":[.1,1.5,3],"Jacaranda bloom":[.1,1.5,3],"Golden rain leaf":[.1,1.4,3],"Golden rain bloom":[.1,1.4,3],"Golden rain capsule":[.1,1.4,3],"Rice shoots":[.04,0,.25]},b={"Brisbane River glaze":[0,.45,.14],"Paddy water":[0,0,.05],"Lagoon water":[0,0,.1]};for(let[z,H]of p)Gd(H,{wind:y[z]??null,water:b[z]??null});let T=[];v.traverse(z=>{/^Hand-lettered.?trade.?sign.?0*02$|^Gable.?lettering/i.test(z.name)&&T.push(z)}),T.forEach(z=>z.removeFromParent()),v.getObjectByName("Wolf125")?.removeFromParent();let w=h.children.find(z=>z.name.startsWith("Rider")),I=x.getObjectByName("Islands"),_=I.userData,S=[I.getObjectByName("Taiwan"),I.getObjectByName("Australia")],R=I.getObjectByName("Airliner"),C=R.getObjectByName("Airliner_stairs"),F=I.getObjectByName("Clouds"),N=I.getObjectByName("Boats"),O=[...I.getObjectByName("Name_letters")?.children??[]];v.add(...m.children);{let z=new un,H=new V;for(let xe of[...v.children]){if(xe===h||xe.getObjectById(h.id)||(z.setFromObject(xe),z.isEmpty()))continue;z.getCenter(H);let[Ge,De]=Ba(H.x,H.z);xe.position.x+=Ge-H.x,xe.position.z+=De-H.z,S[Mo(De)].attach(xe)}}v.add(...S);let L=new Set;function D(z,H){z.updateWorldMatrix(!0,!0);let xe=z.matrixWorld.clone().invert(),Ge=new Map,De=[];z.traverse(Xe=>{if(!Xe.isMesh)return;for(let yt=Xe.parent;yt;yt=yt.parent)if(yt===H||H?.includes?.(yt))return;let tt=Xe.geometry.index?Xe.geometry.toNonIndexed():Xe.geometry.clone();tt.applyMatrix4(new Ke().multiplyMatrices(xe,Xe.matrixWorld));for(let yt of Object.keys(tt.attributes))["position","normal","uv"].includes(yt)||tt.deleteAttribute(yt);tt.attributes.uv||tt.setAttribute("uv",new Rt(new Float32Array(tt.attributes.position.count*2),2));let At=Xe.material;Ge.has(At)||Ge.set(At,[]),Ge.get(At).push(tt),De.push(Xe),At.name.startsWith("Lamp")&&L.add(At)}),De.forEach(Xe=>Xe.removeFromParent());for(let[Xe,tt]of Ge){let At=new st(po(tt),Xe);At.castShadow=At.receiveShadow=!0,z.add(At),tt.forEach(yt=>yt.dispose())}}let k=Qm(Kt,v,Ba,O);for(let z of S)D(z,null);let X=[-.74,.78].map(z=>{let H=new bt;H.position.set(z,.355,0),h.add(H);let xe=h.children.filter(Ge=>Ge.isMesh&&/^(Road.tyre|Polished.rim|Drum.hub|Cross-laced.spoke)/i.test(Ge.name)&&Ge.position.x>0==z>0);for(let Ge of xe)H.attach(Ge);return h.remove(H),H}),K=new V(-.17,.38,0).normalize(),se=new bt;se.position.set(.5,1,0),h.add(se),h.updateWorldMatrix(!0,!0);{let z=new un,H=new V;for(let xe of[...h.children]){if(!xe.isMesh)continue;(/^(Fork|Gaiter|Grip|Handlebar|Headlight|Fluted|Round.headlamp|Gauge|Speedometer|Chrome.mirror|Mirror.stalk)/i.test(xe.name)||/^(Amber.indicator|Indicator.stalk|Rolled.chrome.mudguard)/i.test(xe.name)&&h.worldToLocal(z.setFromObject(xe).getCenter(H)).x>.3)&&se.attach(xe)}}D(h,[w,se]),D(se,null);for(let z of X)h.add(z),D(z,null);se.attach(X[1]),D(R,C),D(C,null),D(F,null),F.traverse(z=>{z.isMesh&&(z.castShadow=!1)}),Kt.add(v,R,F),F.visible=!1,R.rotation.order="YZX",h.rotation.order="YXZ";let ae=N?N.children.map((z,H)=>(z.traverse(xe=>{xe.isMesh&&(xe.castShadow=xe.receiveShadow=!0)}),{b:z,i:H,y:z.position.y})):[];N&&Kt.add(N);let te=JSON.parse(_.colliders),Le=z=>(p.get(z)?.color??new ke(.4,.5,.25)).clone().multiplyScalar(1.15),j=ng(Yt,te,[Le("Island grass \u2022 Taiwan"),Le("Island grass \u2022 Australia")]);Kt.add(j);let re=ig(Yt,B1);Kt.add(re);let B=new bt;if(_.lighthouse){let[z,H,xe]=JSON.parse(_.lighthouse);B.position.set(z,H,xe);let Ge=new as(2.4,18,20,1,!0).translate(0,-9,0).rotateZ(Math.PI/2),De=new an({color:16770736,transparent:!0,opacity:0,blending:ur,depthWrite:!1,side:nn});for(let Xe of[0,Math.PI]){let tt=new st(Ge,De);tt.rotation.y=Xe,tt.rotation.z=-.06,B.add(tt)}B.userData.glow=De,B.visible=!1,Kt.add(B)}let J=sg(Kt,Yt.pads),ee=24,we=new Ii(new sa(.07,1),new Ot({color:16183784,roughness:1,transparent:!0,opacity:.45,depthWrite:!1}),ee);we.frustumCulled=!1,Kt.add(we);let Ie=new Float32Array(ee).fill(1),Be=Array.from({length:ee},()=>new V),nt=new V(-1,.36,.2),ze=new Ke,je=new yn,mt=new V,et=0,me=0;function _e(z,H){if(me-=z,H&&me<=0){me=H;let Ge=et++%ee;Ie[Ge]=0,h.localToWorld(Be[Ge].copy(nt))}let xe=!1;for(let Ge=0;Ge<ee;Ge++){let De=Ie[Ge]=Math.min(1,Ie[Ge]+z*1.7);De<1&&(xe=!0,Be[Ge].y+=z*.4),mt.setScalar(De<1?Math.sin(Math.PI*De)*(.6+De*1.6):0),we.setMatrixAt(Ge,ze.compose(Be[Ge],je,mt))}return we.instanceMatrix.needsUpdate=!0,xe}_e(0,0);let ut=[-39.5,-29.5,-14.2,-5.4,-.25,5.05,-2.9,22,31].map(z=>{let[H,xe]=Ba(z,z===-2.9?.85:z<-20?-1.4:-.42);return{at:new V(H,2.14,xe),kind:"shop"}});for(let[z,H,xe,Ge]of JSON.parse(_.lamps))ut.push({at:new V(z,H,xe),kind:Ge});let U={shop:16751432,tungsten:16753754,led:14871807},ne=Array.from({length:4},()=>{let z=new cr(16751432,0,6,2);return Kt.add(z),{light:z,source:null}}),ue=Array.from({length:6},()=>{let z=new ar(16753754,0,10,1.05,.75,1.6);return Kt.add(z,z.target),{light:z,source:null}}),ve=["Streetlamp glow","Streetlamp LED"].map(z=>p.get(z)).filter(Boolean),le=p.get("Brisbane River glaze"),Te=0,P=!1,M=1,q=0,oe=new V(1e9,0,0);function fe(z){oe.copy(z);let H=De=>De.sort((Xe,tt)=>Xe.at.distanceToSquared(z)-tt.at.distanceToSquared(z)),xe=H(ut.filter(De=>De.kind==="shop")),Ge=H(ut.filter(De=>De.kind!=="shop"));ne.forEach((De,Xe)=>{De.source=xe[Xe],De.light.position.copy(De.source.at)}),ue.forEach((De,Xe)=>{De.source=Ge[Xe],De.light.color.setHex(U[De.source.kind]),De.light.position.copy(De.source.at),De.light.target.position.set(De.source.at.x,0,De.source.at.z),De.light.target.updateMatrixWorld()}),ye()}function ye(){ve.forEach(z=>z.emissiveIntensity=Te*4);for(let z of ne)z.light.intensity=q;for(let z of ue)z.light.intensity=Te*140;J.night(Te),B.visible=Te>.02,B.userData.glow&&(B.userData.glow.opacity=Te*.16)}function be(z){if(M>=1)return!1;M=Math.min(1,M+z/(P?.9:.35));let H=M;return Te=P?H<.18?H*2:H<.3?.08:H<.45?.7:H<.55?.25:Math.min(1,.4+H*.6):1-H,ye(),!0}let ie=["#373e54","#a4b9ee","#a5c2e9","#615b73",1.1,1.22,3.7,"#132538",1],ce=["#b6a3a9","#ffb98f","#e8cfe0","#85808f",2.4,1.45,1.4,"#41778f",.55],Ce=["#c0c0b2","#fff0d6","#e9ece2","#958f86",3.4,1.22,.3,"#4f9aa6",0],he=[[0,ie],[315,ie],[375,ce],[450,Ce],[960,Ce],[1050,["#c3b4a0","#ffdaac","#fbe8ce","#a2958d",3.6,1.64,.45,"#4f97a0",.08]],[1110,["#9d929b","#ff9c62","#e6c8e4","#787586",2.7,1.55,1.6,"#3c6f86",.55]],[1170,ie],[1440,ie]],Ze=()=>{let[z,H]=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Taipei",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date).split(":").map(Number);return z*60+H},Je=document.querySelector(".caption"),dt=new V,G=new V(7,13,9),pe=Ze(),Q=!0,Re=0,ge=Math.atan2(16,19),de=!1,Se=!0,$e=1,St=.4,xt=Math.atan2(16,19),Bt=new V(0,1.2,-.16),zt=.12,Ye=0,gn=null,Xi=0,gi=0,xi=0,vi=0,Yi=0,gs=0,yi=0,xs=0,vs=0,So=-1e9,ji=0,Gs=0,Oa=0,_i={drive:1,lean:0,rpm:.08,brake:0},ii=0,wr=0,Hs=0,za={w:1,h:1},A=null,W=0,$=!1,Y=matchMedia("(prefers-reduced-motion: reduce)").matches,Z=!Y&&localStorage.getItem("ride-motion")!=="off",Ae=localStorage.getItem("ride-quality")??"high",Ue=z=>String(Math.floor(z/60)%24).padStart(2,"0")+"\u2236"+String(z%60).padStart(2,"0");function Ee(){let z=pe,H=he.findIndex(([Tn])=>Tn>z)-1,[xe,Ge]=he[Math.max(0,H)],[De,Xe]=he[Math.max(1,H+1)],tt=ht.clamp((z-xe)/Math.max(De-xe,1),0,1),At=Tn=>new ke(Ge[Tn]).lerp(new ke(Xe[Tn]),tt),yt=Tn=>ht.lerp(Ge[Tn],Xe[Tn],tt),Wt=yt(8);Je.style.color=Wt>.5?"#fff1dc":"#242b27",Je.style.textShadow="none",Kt.background=At(0),i.material.color.copy(At(7)),le?.color.copy(At(7)),n.color.copy(At(1)),t.color.copy(At(2)),t.groundColor.copy(At(3));let Ct=(z-360)/720*Math.PI;dt.set(-Math.cos(Ct)*12-4,4+Math.max(0,Math.sin(Ct))*6.5,8.5).lerp(G,ht.smoothstep(Wt,.4,.9)),n.intensity=yt(4),t.intensity=yt(5),L.forEach(Tn=>Tn.emissiveIntensity=yt(6)),q=1+13*Wt*Wt,re.material.uniforms.uColor.value.setScalar(1-.72*Wt);let rn=z>=1080||z<360;rn!==P&&(P=rn,M=Y?.999:0),ye(),wt("time").value=z,wt("clock").textContent=Ue(z),wt("live").setAttribute("aria-pressed",String(Q)),wt("live").textContent=Q?"\u25CF Live":"Live",wt("livedot").classList.toggle("on",Q),Se=!0}setInterval(()=>{Q&&Ze()!==pe&&(pe=Ze(),Ee())},15e3),wt("time").oninput=z=>{Q=!1,pe=+z.target.value,Ee()},wt("live").onclick=()=>{Q=!0,pe=Ze(),Ee()};let Oe=wt("dial"),He=wt("clockbtn"),ot=z=>{Oe.hidden=!z,He.setAttribute("aria-expanded",String(z))};He.onclick=()=>ot(Oe.hidden),document.addEventListener("pointerdown",z=>{!Oe.hidden&&!z.target.closest(".clockwrap")&&ot(!1)}),wt("time").addEventListener("change",()=>ln.focus());for(let z of document.querySelectorAll("[data-setlang]"))z.onclick=()=>{Wd(z.dataset.setlang),ln.focus()};Fa(()=>{for(let z of document.querySelectorAll("[data-setlang]"))z.setAttribute("aria-pressed",String(z.dataset.setlang===_o))});function it(){let{w:z,h:H}=za,xe=Kd(z,H)/$e*(1+wr+Hs);e.top=xe/2,e.bottom=-xe/2,e.left=-xe*z/(2*H),e.right=-e.left,e.updateProjectionMatrix(),Se=!0}function qe(){let{width:z,height:H}=ln.getBoundingClientRect();r.setPixelRatio(Math.min(devicePixelRatio,Ae==="high"?1.65:1)),r.setSize(z,H,!1),za={w:z,h:H},it()}function Et(){n.castShadow=Ae==="high",j.visible=Ae==="high",qe()}let kt=()=>wt("zoom").textContent=$e<1.2?ct("Zoom in +","\u653E\u5927 +"):ct("Wide view \u2212","\u5EE3\u89D2 \u2212");wt("zoom").onclick=()=>{$e=$e<1.2?1.5:1,kt(),it(),ln.focus()},ln.addEventListener("wheel",z=>{z.preventDefault(),$e=ht.clamp($e*Math.exp(-z.deltaY*(z.ctrlKey?.01:.0015)),.55,2.6),kt(),it()},{passive:!1});let Tt=null;ln.onpointerdown=z=>{In.start(),Tt=[z.clientX,z.clientY,St,xt],ln.setPointerCapture(z.pointerId)},ln.onpointermove=z=>{Tt&&(St=Tt[2]-(z.clientX-Tt[0])*.006,xt=ht.clamp(Tt[3]+(z.clientY-Tt[1])*.005,.32,1.4),Se=!0)},ln.onlostpointercapture=()=>Tt=null;let Mt=new Set,Ht=new Map,Fe=z=>({arrowup:"w",arrowdown:"s",arrowleft:"a",arrowright:"d"})[z.key.toLowerCase()]??z.key.toLowerCase(),Mn=JSON.parse(_.airliner),vt=[Mn.door[0],Mn.door[1]-.8];function Sn(z){let H=Yt.islands[z].runway;W=z,R.position.set(H.park,0,H.z),R.rotation.set(0,Math.PI,0),C.visible=!0}let Gn=(z,[H,xe])=>{let Ge=Yt.islands[z].runway;return[Ge.park-H,Ge.z-xe]},Hn=z=>Gn(W,z);function ys(){return A?[]:Mn.rects.map(([z,H,xe,Ge])=>{let[De,Xe]=Hn([H,Ge]),[tt,At]=Hn([z,xe]);return[De,tt,Xe,At]})}let It=dg({bike:h,root:w,batch:D,levers:p.get("Satin nickel"),ground:a,bars:se});w.removeFromParent();let Xt=new an({color:16763276,transparent:!0,opacity:.55,depthFunc:Wr,depthWrite:!1}),$n=new st(new $t(.075,.1,.16),new Ot({color:5901576,emissive:16722450,emissiveIntensity:.15,roughness:.4}));$n.position.set(-.905,.83,0),h.add($n);let Pt=160,wn=new Ii(new _n(.34,.085).rotateX(-Math.PI/2),new an({color:1841430,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Pt);wn.instanceMatrix.setUsage(Au),wn.frustumCulled=!1,Kt.add(wn);{let z=new Ke().makeScale(0,0,0);for(let H=0;H<Pt;H++)wn.setMatrixAt(H,z)}let _s=0,ka=new Ke,Jd=new yn,wo=new V,Rg=new V(1,1,1),Ig=new V(0,1,0);function Pg(){h.localToWorld(wo.set(-.74,0,0)),wo.y=a.height(wo.x,wo.z)+.012,Jd.setFromAxisAngle(Ig,zt),wn.setMatrixAt(_s++%Pt,ka.compose(wo,Jd,Rg)),wn.instanceMatrix.needsUpdate=!0}let Qd=[...F1.blocks,...D1.blocks,...te.rects,...J.list.map(z=>z.rect)],Lg=te.circles,bi=.45;function To(z,H){if(!a.rideable(z,H))return!1;for(let xe of Qd)if(z>xe[0]-bi&&z<xe[1]+bi&&H>xe[2]-bi&&H<xe[3]+bi)return!1;for(let xe of ys())if(z>xe[0]-bi&&z<xe[1]+bi&&H>xe[2]-bi&&H<xe[3]+bi)return!1;for(let[xe,Ge,De]of Lg){let Xe=z-xe,tt=H-Ge;if(Xe*Xe+tt*tt<(De+bi)*(De+bi))return!1}return!0}let Va=()=>ln.clientWidth<650;function Ao(z,H,xe=0){Mt.clear(),Ht.clear(),h.position.set(z,a.height(z,H)+.03,H),zt=xe,Ye=0,vi=Yi=gs=yi=xs=ji=Gs=0,vs=a.height(z,H),Bt.x=z,Bt.z=H-(Va()?1.6:2),Se=!0,W!==Mo(H)&&Sn(Mo(H))}function Eo(){Si?.cancel(),A&&Cr(),Ao(...Yt.start),St=.4,xt=Math.atan2(16,19),k.reset()}function ef(z,H,xe=0){Si?.cancel(),A&&Cr(),Ao(z,H,xe),ln.focus()}let xh=wt("sound"),tf=()=>{xh.textContent=In.muted?ct("Sound off","\u975C\u97F3"):ct("Sound on","\u8072\u97F3 \u958B"),xh.setAttribute("aria-pressed",String(!In.muted))},vh=()=>{In.toggle(),tf()};xh.onclick=()=>{vh(),ln.focus()},Fa(()=>{tf(),kt(),gn=null}),k.onHit(z=>{In.thump(z),Y||(ii=Math.min(.5,ii+z*.1)),Ye*=.95}),wt("reset").onclick=()=>{Eo(),ln.focus()};let nf=Sf.filter(z=>z.stop).map(z=>{let[H,xe]=Ba(z.x,0);return{x:H,z:xe,name:z.stop,title:z.title,text:z.summary,link:"index.html#"+z.id,label:ct("Project details","\u4F5C\u54C1\u4ECB\u7D39")}}),yh=wt("toast"),sf=0,rf=-1e9;function Ng(){let z=performance.now();z-rf>5e3&&(rf=z,Tr(ct("\u{1F43E} Stopping for the strays","\u{1F43E} \u6709\u8C93\u72D7\uFF0C\u81EA\u52D5\u715E\u8ECA"),2e3))}function of(){let z=performance.now();z-So>3500&&(So=z,Tr(ct("\u26F0 Too steep to ride up here","\u26F0 \u592A\u9661\u4E86\uFF0C\u9A0E\u4E0D\u4E0A\u53BB"),2400))}function Tr(z,H=2600){yh.textContent=z,yh.classList.remove("gone"),clearTimeout(sf),sf=setTimeout(()=>yh.classList.add("gone"),H)}function af(z){let H=window.open(z.url,"_blank");H?(H.opener=null,Tr(ct("\u2197 "+z.title+" opened in a new tab","\u2197 \u5DF2\u5728\u65B0\u5206\u9801\u6253\u958B "+z.title))):Tr(ct("Press E or tap the button to open "+z.title,"\u6309 E \u6216\u9EDE\u6309\u9215\u6253\u958B "+z.title),4e3)}let _h=wt("note");function cf(){if(!(!gn||A)){if(gn.gate)return df();if(gn.pad)return gn.pad.opened=!0,af(gn.pad);Ye=0,Mt.clear(),Ht.clear(),wt("shop").textContent=gn.name,wt("title").textContent=gn.title,wt("story").textContent=gn.text,wt("link").hidden=!gn.link,gn.link&&(wt("link").href=gn.link,wt("link").textContent=gn.label+" \u2197"),_h.showModal()}}wt("visit").onclick=cf,wt("close").onclick=()=>_h.close();let bh=wt("skip");bh.onclick=()=>{A&&Cr(),ln.focus()};let lf=z=>{let[H,xe]=Gn(z,vt);return[H,xe,0]},Fg=[{icon:"\u2605",zh:"\u8D77\u9EDE",en:"Start \xB7 HENRY TSAI",at:[...Yt.start,0]},{icon:"\u{1F3C1}",zh:"\u74B0\u53F0\u8CFD\u8ECA",en:"Round-Taiwan race",at:[-26,6.4,Math.PI/2]},{icon:"\u2693",zh:"\u6F01\u6E2F\u71C8\u5854",en:"Harbour and lighthouse",at:[-112,-6,Math.PI]},{icon:"\u{1F3EE}",zh:"\u5EDF\u53E3\u591C\u5E02",en:"Night market",at:[-94,13.7,Math.PI]},{icon:"\u25A6",zh:"\u4F5C\u54C1\u5EE3\u5834",en:"Project plaza",at:[-64,8,Math.PI]},{icon:"\u{1F6F5}",zh:"\u5764\u9D3B\u6A5F\u8ECA",en:"Motorbike shop",at:[3.5,2.65,0]},{icon:"\u2708",zh:"\u53F0\u7063\u6A5F\u5834",en:"Taiwan airport",at:lf(0)},{icon:"\u2708",zh:"\u5E03\u91CC\u65AF\u672C\u6A5F\u5834",en:"Brisbane airport",at:lf(1)},{icon:"\u{1F309}",zh:"\u5E03\u91CC\u65AF\u672C\u6CB3",en:"Brisbane River",at:[...Ba(22,2.65),0]},{icon:"\u25A6",zh:"\u5E03\u91CC\u65AF\u672C\u4F5C\u54C1",en:"Brisbane projects",at:[121.5,124.5,0]},{icon:"\u{1F3A1}",zh:"\u6469\u5929\u8F2A",en:"Big wheel",at:[98,117.5,0]},{icon:"\u{1F334}",zh:"\u6F5F\u6E56",en:"Lagoon",at:[126,137.5,0]},{icon:"\u{1F3D6}",zh:"\u6D77\u7058",en:"Beach",at:[104,190,0]}],Mi=ag({world:Yt,pads:Yt.pads,stops:nf,markers:Fg,travel:ef,player:()=>A?{x:R.position.x,z:R.position.z,heading:A.yaw}:{x:h.position.x,z:h.position.z,heading:zt},options:{sound:{label:()=>In.muted?ct("Off","\u95DC"):ct("On","\u958B"),run:vh},quality:{label:()=>Ae==="high"?ct("High","\u9AD8"):ct("Low","\u4F4E"),run:()=>{Ae=Ae==="high"?"low":"high",localStorage.setItem("ride-quality",Ae),Et()}},live:{label:()=>Q?ct("Taipei time \u25CF Live","\u53F0\u5317\u6642\u9593 \u25CF Live"):ct("Manual \xB7 back to Live","\u624B\u52D5 \xB7 \u56DE\u5230 Live"),run:()=>{Q=!0,pe=Ze(),Ee()}},motion:{label:()=>Z?ct("Wind and water on","\u98A8\u548C\u6C34 \u958B"):ct("Still","\u975C\u6B62"),run:()=>{Z=!Z,localStorage.setItem("ride-motion",Z?"on":"off"),Se=!0}},respawn:{run:()=>ef(...Yt.start)},reset:{run:Eo}}});wt("guidebtn").onclick=()=>Mi.toggle("home"),wt("mapbtn").onclick=()=>Mi.toggle("map");let Dg=wt("drivehint");window.onkeydown=z=>{if(!$||_h.open||z.ctrlKey||z.metaKey||z.altKey)return;let H=Fe(z);if(z.key.startsWith("Arrow")&&!Mi.isOpen&&(z.preventDefault(),z.target!==ln&&ln.focus()),Mi.isOpen){H==="escape"?(z.preventDefault(),Mi.close()):H==="m"?Mi.toggle("map"):(H==="h"||H==="?")&&Mi.toggle("home");return}if(H==="m"){Mi.open("map"),Ga();return}if(H==="h"||H==="?"){Mi.open("home"),Ga();return}if(H==="l"){vh();return}if(A){(H==="escape"||H==="e")&&Cr();return}if(Si.key(H)){z.preventDefault();return}["w","a","s","d","shift"].includes(H)&&(H!=="shift"&&z.preventDefault(),Mt.add(H),In.start(),Dg.classList.add("gone")),H==="e"&&!z.repeat&&cf(),H==="r"&&Eo()},window.onkeyup=z=>Mt.delete(Fe(z));for(let z of document.querySelectorAll("[data-drive]"))z.onpointerdown=H=>{H.preventDefault(),In.start(),z.setPointerCapture(H.pointerId),Ht.set(H.pointerId,z.dataset.drive)},z.onlostpointercapture=H=>Ht.delete(H.pointerId);function Ga(){Mt.clear(),Ht.clear(),Ye=0,Xi=0}window.addEventListener("blur",Ga);let Ar=1,Ws=2.6,Er=8,Ha=2.6,hf=1.4,uf=9;function Bg(z){let H=De=>{let Xe=1-De;return[0,1].map(tt=>Xe*Xe*Xe*z[0][tt]+3*Xe*Xe*De*z[1][tt]+3*Xe*De*De*z[2][tt]+De*De*De*z[3][tt])},xe=[[0,...H(0)]],Ge=0;for(let De=1;De<=240;De++){let Xe=H(De/240),tt=xe[De-1];Ge+=Math.hypot(Xe[0]-tt[1],Xe[1]-tt[2]),xe.push([Ge,...Xe])}return{length:Ge,at:De=>{De=ht.clamp(De,0,Ge);let Xe=0,tt=240;for(;tt-Xe>1;){let Ct=Xe+tt>>1;xe[Ct][0]<De?Xe=Ct:tt=Ct}let At=xe[Xe],yt=xe[tt],Wt=(De-At[0])/Math.max(yt[0]-At[0],1e-6);return[At[1]+(yt[1]-At[1])*Wt,At[2]+(yt[2]-At[2])*Wt]}}}function df(){Si.cancel();let z=Yt.islands[W].runway,H=Yt.islands[1-W].runway,xe=Bg([[z.liftoff,z.z],[z.liftoff-30,z.z],[H.touchdown-30,H.z],[H.touchdown,H.z]]);A={t:0,from:z,to:H,path:xe,v0:2*(z.park-z.liftoff)/Ws,v1:2*(H.park-H.touchdown)/Ha,yaw:Math.PI,bank:0},gn=null,wt("visit").hidden=!0,bh.hidden=!1,h.visible=!1,Ye=0,Mt.clear(),Ht.clear(),In.update(0,0),Y&&Cr()}function Cr(){let z=A?Mo(A.to.z):W;A=null,Hs=0,it(),F.visible=!1,h.visible=!0,bh.hidden=!0,Sn(z);let[H,xe]=Hn(vt);Ao(H,xe,0)}function Ug(z){let H=A;H.t+=z;let xe=H.t,Ge,De=0,Xe,tt=Math.PI,At=0,yt=0,{from:Wt,to:Ct,path:rn}=H;if(C.visible=xe<Ar*.5,(xe-=Ar)<0)Ge=Wt.park,Xe=Wt.z;else if((xe-=Ws)<0){let An=1+xe/Ws;Ge=Wt.park+(Wt.liftoff-Wt.park)*An*An,Xe=Wt.z}else if((xe-=Er)<0){let An=1+xe/Er,qs=An*An,Wn=qs*An,Co=rn.length,Xs=(Wn-2*qs+An)*Er*H.v0+(-2*Wn+3*qs)*Co+(Wn-qs)*Er*H.v1;[Ge,Xe]=rn.at(Xs);let[Ro,Xa]=rn.at(Xs+1.5),Io=Xs/Co;De=uf*ht.smoothstep(Io,0,.24)*(1-ht.smoothstep(Io,.76,1));let Ya=(Xs+1.5)/Co,Po=uf*ht.smoothstep(Ya,0,.24)*(1-ht.smoothstep(Ya,.76,1));tt=Math.atan2(-(Xa-Xe),Ro-Ge),At=Math.atan2(Po-De,1.5);let Ms=tt-H.yaw;Ms=Math.atan2(Math.sin(Ms),Math.cos(Ms)),yt=ht.clamp(-Ms/Math.max(z,.001)*.35,-.55,.55)}else if((xe-=Ha)<0){let An=1+xe/Ha;Ge=Ct.touchdown+(Ct.park-Ct.touchdown)*(1-(1-An)*(1-An)),Xe=Ct.z,tt=0}else if((xe-=hf)<0)Ge=Ct.park,Xe=Ct.z,tt=Math.PI*ht.smoothstep(1+xe/hf,0,1);else return Cr();H.yaw=tt,H.bank=ht.damp(H.bank,yt,3,z),R.position.set(Ge,De,Xe),R.rotation.set(H.bank,tt,At);let Tn=H.t>Ar+Ws*.6&&H.t<Ar+Ws+Er+Ha*.3;F.visible=Tn;let bs=H.t>Ar+Ws&&H.t<Ar+Ws+Er?1.3:.35;return Math.abs(Hs-bs)>.002&&(Hs=ht.damp(Hs,bs,1.6,z),it()),!0}function Wa(z){if(gi=0,document.hidden)return;if(d.active){Xi=z,gi=requestAnimationFrame(Wa);return}let H=Xi?Math.min((z-Xi)/1e3,.1):0;Xi=z,be(H)&&(Se=!0);let xe=Z&&$;if(xe){yo.uTime.value+=H;for(let{b:yt,i:Wt,y:Ct}of ae){let rn=yo.uTime.value;yt.position.y=Ct+Math.sin(rn*1.3+Wt*2)*.06,yt.rotation.x=Math.sin(rn*1.1+Wt)*.05,yt.rotation.y=Math.sin(rn*.4+Wt)*.04}B.visible&&(B.rotation.y+=H*.7)}let Ge;if(A&&Ug(H))Se=!0,In.update(0,0),Ge=new V(R.position.x,R.position.y+2.4,R.position.z-2);else{let yt=si=>Mt.has(si)||[...Ht.values()].includes(si),Wt=+yt("a")-+yt("d"),Ct=+yt("w")-+yt("s"),rn=Mt.has("shift")?1:0,Tn=7+2.6*rn,bs=qa.ahead(h.position.x,h.position.z,zt,Ye||Ct*.01);bs!==null&&Math.abs(Ye)>.4&&bs<.5+Ye*Ye/16+Math.abs(Ye)*.2&&(Ct=Ye>0?-1:1,Ng()),Si.frozen&&(Ct=0);let An;Ct>0?An=Ye<0?10:Ye>Tn?-2.5:((6.2+2.5*rn)*(1-Ye/Tn)+.4)*_i.drive:Ct<0?An=Ye>.05?-11:-2.2*Math.max(0,1+Ye/1.3):An=-Math.sign(Ye)*Math.min(Math.abs(Ye)/Math.max(H,.001),1.5+.1*Ye*Ye),An-=6.9*Math.sin(Re);let qs=Ye;Ye=ht.clamp(Ye+An*H,-1.3,9.6),bs!==null&&Ye>0&&(Ye=Math.min(Ye,bs<.15?0:bs<1.2?.45:Ye)),Si.frozen&&(Ye=0),vi=ht.damp(vi,Wt,10,H);let Wn=Math.abs(Ye),Co=ht.clamp(Wn/1.8,0,1)*(1-.4*ht.clamp((Wn-4)/5,0,1)),Xs=vi*2.1*Co*(Ye<0?-1:1),Ro=Wn>.012;if(se.quaternion.setFromAxisAngle(K,vi*ht.lerp(.55,.08,ht.clamp(Wn/5,0,1))),Ct>0&&Re>.3&&Ye<.8&&Ye<=qs&&of(),Ro){for(let Gg of X)Gg.rotation.z-=Ye*H/.355;zt+=Xs*H;let{x:si,z:Mf}=h.position,Lo=si+Math.cos(zt)*Ye*H,No=Mf-Math.sin(zt)*Ye*H;To(Lo,No)?h.position.set(Lo,h.position.y,No):(a.tooSteep(Lo,No)&&of(),To(Lo,Mf)?(h.position.x=Lo,Ye*=1-2*H):To(si,No)?(h.position.z=No,Ye*=1-2*H):(Math.abs(Ye)>2.5&&(In.thump(Math.abs(Ye)*.5),Y||(ii=Math.min(.4,ii+.15))),Ye*=-.2))}let Xa=ht.clamp(-Math.atan(Ye*Xs/9.8)*1.7,-.5,.5)+_i.lean,Io=H?ht.clamp((Ye-qs)/H*.012,-.1,.09):0;H&&(gs+=((Xa-Yi)*60-gs*12)*H,Yi+=gs*H,Gs+=((Io-ji)*95-Gs*10)*H,ji+=Gs*H);let Ya=Math.abs(Yi-Xa)>5e-4||Math.abs(ji-Io)>5e-4||Math.abs(Gs)>.002||Math.abs(gs)>.002||Math.abs(xs)>.002,{x:Po,z:Ms}=h.position,ff=Math.cos(zt)*.6,pf=Math.sin(zt)*.6,Sh=a.height(Po,Ms);Re=Math.atan2(a.height(Po+ff,Ms-pf)-a.height(Po-ff,Ms+pf),1.2);let mf=H?(Sh-vs)/H:0;vs=Sh,H&&(xs+=(-yi*220-xs*14-mf*12)*H+(Math.random()-.5)*Wn*.012*H*60,yi=ht.clamp(yi+xs*H,-.04,.04));let Og=Wn<.3&&!Y?Math.sin(Xi*.37)*.0016:0;h.rotation.set(Yi,zt,ji+Re),h.position.y=Sh+.03+Math.abs(ji)*.76+yi+Og,h.updateMatrixWorld(!0),_i=It.update(H,{speed:Ye,gas:Ct,steer:vi,lean:Yi,rise:mf}),$&&qa.step(H,h.position,Ye,zt,Ct,performance.now()/1e3)&&(Se=!0),_i.busy&&(Se=!0),_i.clunk&&In.clunk(),$n.material.emissiveIntensity=.15+_i.brake*3.2;let gf=_i.brake>.5&&Ye>3;In.skid(gf?Math.min(1,(Ye-3)/5):0),gf&&(Oa-=Ye*H)<=0&&(Oa=.16,Pg()),(Ro||Ya)&&(Se=!0),k.step(H,h,Ye,zt)&&(Se=!0),_e(H,Ct>0?.05:Ro?.18:0)&&(Se=!0),In.update(Ye,Ct>0?1:0,_i.rpm);let{x:Ys,z:Zi}=h.position,Ki=J.at(Ys,Zi);J.step(H,Ki,Wn<.35&&Ct<=0)&&(Se=!0),Ki&&Ki.level>=1&&!Ki.opened&&(Ki.opened=!0,af(Ki)),Si.step(H,{x:Ys,z:Zi,pace:Wn,gas:Ct})&&(Se=!0);let qn=Ki?{pad:Ki,name:"\u2197 "+Ki.title}:nf.find(si=>Math.abs(Ys-si.x)<2.25&&Zi-si.z<3.25&&Zi-si.z>-1),[zg,kg]=Hn(vt);!qn&&Math.hypot(Ys-zg,Zi-kg)<2.4&&(qn={gate:!0,name:"\u2708 "+ct(["Fly to Taiwan","Fly to Brisbane"][1-W]+" (E)","\u98DB\u5F80"+Yt.islands[1-W].name+"\uFF08E\uFF09")}),qn?.name!==gn?.name&&(gn=qn,wt("visit").hidden=!qn,qn&&(wt("visit").textContent=qn.gate?qn.name:qn.pad?ct("\u2197 Open "+qn.pad.title+" on GitHub (E)","\u2197 \u5728 GitHub \u6253\u958B "+qn.pad.title+"\uFF08E\uFF09"):ct("Explore "+qn.name+"  \u2197","\u901B\u901B "+qn.name+"  \u2197")));let xf=Yt.islands[Mo(Zi)],vf=xf.land.map(si=>si[0]),yf=Math.min(...vf),Vg=Math.max(...vf);wt("district").textContent=ct(["Taiwan","Brisbane"][Mo(Zi)],xf.name),wt("district").lang=_o==="zh"?"zh-Hant":"en",wt("meter").style.setProperty("--progress",ht.clamp((Ys-yf)/(Vg-yf)*100,0,100)+"%");let _f=Va();Ge=new V(Ys+Math.cos(zt)*Ye*.32,(_f?.9:1.2)+a.height(Ys,Zi),Zi-(_f?1.6:2)-Math.sin(zt)*Ye*.15);let bf=Y?0:Math.min(Wn/9,1)*.12;Math.abs(wr-bf)>5e-4&&(wr=ht.damp(wr,bf,2,H),it())}Bt.distanceToSquared(Ge)>1e-5&&(Bt.lerp(Ge,1-Math.exp(-(A?3:4)*H)),Se=!0);let De=A?null:Si.bearing(h.position.x,h.position.z);if(De!==null&&!Tt){let yt=Math.atan2(Math.sin(De-St),Math.cos(De-St));Math.abs(yt)>.001&&(St+=yt*(1-Math.exp(-2.2*H)),Se=!0)}let Xe=De!==null?.5:xt,tt=A?Xe:Mh.clearAngle(h.position.x,h.position.y+.05,h.position.z,St,Xe,1.57),At=Math.min(tt,1.4);if(de=tt>1.4,Math.abs(ge-At)>.001&&(ge=ht.damp(ge,At,At>ge?6:Tt?12:1.5,H),Se=!0),ii=Math.max(0,ii-H*2.5),ii&&(Se=!0),Se||xe&&z-xi>32){Bt.distanceToSquared(oe)>9&&fe(Bt),n.target.position.set(Bt.x,0,Bt.z),n.position.copy(n.target.position).add(dt),i.position.x=Bt.x,i.position.z=Bt.z;let yt=50,Wt=Math.cos(ge)*yt;if(e.position.set(Bt.x+Math.sin(St)*Wt,Bt.y+Math.sin(ge)*yt,Bt.z+Math.cos(St)*Wt),e.lookAt(Bt),ii&&e.position.add(new V(Math.random()-.5,Math.random()-.5,0).multiplyScalar(ii*.3)),e.updateMatrixWorld(),r.render(Kt,e),Se=!1,xi=z,de&&!A){let Ct=[];h.traverse(rn=>{rn.isMesh&&(Ct.push([rn,rn.material]),rn.material=Xt)}),r.autoClear=!1,r.render(h,e),r.autoClear=!0;for(let[rn,Tn]of Ct)rn.material=Tn}}gi=requestAnimationFrame(Wa)}let Si=_g({scene:Kt,world:Yt,ground:a,host:ln.parentElement,say:Tr,moveTo:Ao});Qd.push(Si.rect),new URLSearchParams(location.search).has("debug")&&(window.ride={street:k,bike:h,plane:R,moveTo:Ao,board:df,free:To,ground:a,henry:It,scene:Kt,pads:J,guide:Mi,camera:e,renderer:r,setTime:z=>{Q=!1,pe=z,Ee()},get speed(){return Ye},get flight(){return A},get skyline(){return Mh},get elev(){return ge},get strays(){return qa},race:Si}),Sn(0),new ResizeObserver(qe).observe(ln),Et(),Ee(),M=1,Te=P?1:0,ye(),Eo();let qa=mg({scene:Kt,ground:a,free:To}),Mh=fg(r,Kt,{x0:-150,x1:166,z0:-82,z1:214},[h,R,F,wn,we,qa.group]);document.addEventListener("visibilitychange",()=>{Ga(),In.pause(document.hidden),document.hidden?(cancelAnimationFrame(gi),gi=0):gi||(Se=!0,gi=requestAnimationFrame(Wa))}),Ag(Kt,h),r.compile(Kt,e),d.hold(),requestAnimationFrame(Wa),Cg=async()=>{Eo();let{x:z,z:H}=h.position;Bt.set(z,(Va()?.9:1.2)+a.height(z,H),H-(Va()?1.6:2)),ge=Math.min(Mh.clearAngle(z,h.position.y+.05,H,St,xt,1.57),1.4),await d.reveal({focus:Bt.clone(),bearing:St,elev:ge}),document.body.classList.remove("intro"),$=!0,Se=!0,ln.focus(),Tr(matchMedia("(pointer:coarse)").matches?ct("Tap Guide for help \xB7 Map to jump anywhere","\u9EDE\u300C\u8AAA\u660E\u300D\u770B\u64CD\u4F5C \xB7 \u300C\u5730\u5716\u300D\u5FEB\u901F\u79FB\u52D5"):ct("Press H for the guide \xB7 M for the map","\u6309 H \u6253\u958B\u8AAA\u660E\u66F8 \xB7 M \u770B\u5730\u5716"),4200)},d.progress(1),$d.ready()}U1().catch(r=>{console.error(r),$d.fail()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
