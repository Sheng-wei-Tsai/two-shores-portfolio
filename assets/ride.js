var Oh=[{id:"gradland",title:"Gradland",repository:"https://github.com/Sheng-wei-Tsai/gradland",question:"How can graduates get useful feedback on an Australian tech r\xE9sum\xE9?",evidence:"https://github.com/Sheng-wei-Tsai/gradland-showcase",domain:"AI engineering",summary:"Help international IT graduates turn a r\xE9sum\xE9 into specific next steps. A repeatable evaluation caught incomplete model responses and made quality and cost comparable.",stack:"Next.js \xB7 PostgreSQL \xB7 LLM evaluations",live:"https://gradland.au/",x:-.25,stop:"Ice shop",featured:1,image:"gradland.jpg",links:{live:"https://gradland.au/",source:"https://github.com/Sheng-wei-Tsai/gradland",evidence:"https://github.com/Sheng-wei-Tsai/gradland-showcase"},case_stack:"Next.js 16 \xB7 React 19 \xB7 TypeScript \xB7 Supabase Postgres \xB7 Stripe \xB7 Claude and OpenAI models",case:{en:{kicker:"AI engineering \xB7 solo product since March 2026",outcome:"Career tools for international IT graduates in Australia, with an AI r\xE9sum\xE9 analyser scored against labelled cases on every prompt change.",problem:"International IT graduates in Australia need r\xE9sum\xE9 feedback, interview practice, visa tracking and job search, in English and Traditional Chinese. Every AI call costs money, can be attacked through its input and can return malformed output.",built:["An AI r\xE9sum\xE9 analyser, interview mentor, visa tracker, live Australian job search and market insights, in English and Traditional Chinese.","One guarded path for every model call: a same-origin check, session and plan checks, a daily cap per endpoint kept in Postgres, user text wrapped as data, and output validated before it reaches the browser.","Subscriptions driven only by signed, idempotent Stripe webhooks.","21 GitHub Actions workflows, including a daily job scraper and a weekly dependency fix that opens its own tested pull request. 80 Vitest test files gate every deploy."],decisions:["Score the r\xE9sum\xE9 analyser against 12 labelled cases on every pull request that touches its prompt. The first run caught a token-limit bug failing 34 of 36 runs; the fix took the pass rate from 6% to 83% at 95% lower cost.","Route each task to the cheapest model that does it well, and cap each AI endpoint per day.","Treat every model call as untrusted input and untrusted output."]},zh:{kicker:"AI \u5DE5\u7A0B \xB7 2026 \u5E74 3 \u6708\u8D77\u7368\u7ACB\u958B\u767C",outcome:"\u7D66\u5728\u6FB3\u6D32\u7684\u570B\u969B IT \u7562\u696D\u751F\u7684\u6C42\u8077\u5DE5\u5177\uFF1BAI \u5C65\u6B77\u5206\u6790\u6BCF\u6B21\u6539\u63D0\u793A\u8A5E\u90FD\u6703\u8DD1\u4E00\u7D44\u6A19\u8A3B\u597D\u7684\u6E2C\u8A66\u6848\u4F8B\u8A55\u5206\u3002",problem:"\u5728\u6FB3\u6D32\u7684\u570B\u969B IT \u7562\u696D\u751F\u9700\u8981\u5C65\u6B77\u5EFA\u8B70\u3001\u9762\u8A66\u7DF4\u7FD2\u3001\u7C3D\u8B49\u8FFD\u8E64\u548C\u627E\u5DE5\u4F5C\uFF0C\u800C\u4E14\u8981\u6709\u82F1\u6587\u548C\u7E41\u9AD4\u4E2D\u6587\u3002\u6BCF\u4E00\u6B21 AI \u547C\u53EB\u90FD\u8981\u82B1\u9322\uFF0C\u8F38\u5165\u53EF\u80FD\u88AB\u653B\u64CA\uFF0C\u8F38\u51FA\u4E5F\u53EF\u80FD\u683C\u5F0F\u932F\u8AA4\u3002",built:["AI \u5C65\u6B77\u5206\u6790\u3001\u9762\u8A66\u5C0E\u5E2B\u3001\u7C3D\u8B49\u8FFD\u8E64\u3001\u5373\u6642\u6FB3\u6D32\u8077\u7F3A\u641C\u5C0B\u548C\u5E02\u5834\u5206\u6790\uFF0C\u63D0\u4F9B\u82F1\u6587\u8207\u7E41\u9AD4\u4E2D\u6587\u3002","\u6240\u6709\u6A21\u578B\u547C\u53EB\u90FD\u8D70\u540C\u4E00\u689D\u9632\u8B77\u8DEF\u7DDA\uFF1A\u540C\u6E90\u6AA2\u67E5\u3001\u767B\u5165\u8207\u65B9\u6848\u6AA2\u67E5\u3001\u6BCF\u500B\u7AEF\u9EDE\u5728 Postgres \u88E1\u7684\u6BCF\u65E5\u4E0A\u9650\u3001\u4F7F\u7528\u8005\u6587\u5B57\u7576\u6210\u8CC7\u6599\u5305\u8D77\u4F86\uFF0C\u8F38\u51FA\u9A57\u8B49\u904E\u624D\u9001\u5230\u700F\u89BD\u5668\u3002","\u8A02\u95B1\u72C0\u614B\u53EA\u7531\u7C3D\u7AE0\u9A57\u8B49\u3001\u53EF\u91CD\u653E\u7684 Stripe webhook \u6C7A\u5B9A\u3002","21 \u500B GitHub Actions \u5DE5\u4F5C\u6D41\u7A0B\uFF0C\u5305\u62EC\u6BCF\u65E5\u8077\u7F3A\u722C\u87F2\uFF0C\u4EE5\u53CA\u6BCF\u9031\u81EA\u52D5\u4FEE\u76F8\u4F9D\u5957\u4EF6\u3001\u81EA\u5DF1\u958B\u6E2C\u8A66\u904E\u7684 PR\u3002\u6BCF\u6B21\u90E8\u7F72\u524D\u8981\u904E 80 \u500B Vitest \u6E2C\u8A66\u6A94\u3002"],decisions:["\u6BCF\u500B\u52D5\u5230\u63D0\u793A\u8A5E\u7684 PR \u90FD\u7528 12 \u500B\u6A19\u8A3B\u6848\u4F8B\u8A55\u5206\u5C65\u6B77\u5206\u6790\u3002\u7B2C\u4E00\u6B21\u8DD1\u5C31\u6293\u5230\u4E00\u500B token \u4E0A\u9650\u7684 bug\uFF0C36 \u6B21\u88E1\u5931\u6557 34 \u6B21\uFF1B\u4FEE\u597D\u5F8C\u901A\u904E\u7387\u5F9E 6% \u5347\u5230 83%\uFF0C\u6210\u672C\u5C11 95%\u3002","\u6BCF\u500B\u4EFB\u52D9\u4EA4\u7D66\u505A\u5F97\u597D\u7684\u6700\u4FBF\u5B9C\u6A21\u578B\uFF0C\u6BCF\u500B AI \u7AEF\u9EDE\u6BCF\u5929\u6709\u4E0A\u9650\u3002","\u628A\u6BCF\u6B21\u6A21\u578B\u547C\u53EB\u7684\u8F38\u5165\u548C\u8F38\u51FA\u90FD\u7576\u6210\u4E0D\u53EF\u4FE1\u4EFB\u3002"]}}},{id:"ann-hostel-ayutthaya",title:"UNIT 2 Hostel",repository:"https://github.com/Sheng-wei-Tsai/ann-hostel-ayutthaya",question:"What happens when two guests request the last bed for the same night?",evidence:"https://github.com/Sheng-wei-Tsai/ann-hostel-ayutthaya/blob/3c8e2b8aa786861f42b8310940692afa32fe4b02/tests/integration/createPendingReservation.test.ts",domain:"Booking systems",summary:"Reserve a hostel bed across several nights. A database constraint and a concurrent booking test protect the last available bed when two guests request it together.",stack:"Next.js \xB7 PostgreSQL \xB7 Integration tests",live:"https://annhostelinayutthaya.vercel.app/en",x:22,stop:"Queenslander",featured:2,image:"ann-hostel-ayutthaya.jpg",links:{live:"https://annhostelinayutthaya.vercel.app/en",source:"https://github.com/Sheng-wei-Tsai/ann-hostel-ayutthaya",evidence:"https://github.com/Sheng-wei-Tsai/ann-hostel-ayutthaya/blob/3c8e2b8aa786861f42b8310940692afa32fe4b02/tests/integration/createPendingReservation.test.ts"},case_stack:"Next.js \xB7 TypeScript \xB7 Postgres \xB7 Drizzle \xB7 next-intl \xB7 Vitest \xB7 Playwright",case:{en:{kicker:"Booking systems \xB7 a co-working hostel in Ayutthaya",outcome:"Guests book a dorm bed across several nights; a database constraint and a race test make sure the last bed goes to exactly one of them.",problem:"A small co-working hostel in Ayutthaya, Thailand, takes dorm bookings online in English, Thai and Chinese. Two guests must never get the same bed for the same night, even when they press Book at the same moment.",built:["Multi-night bookings stored as one row per bed per night, with a pending state, owner approval or rejection, confirmation and cancellation, each with integration tests.","Rules checked at booking time: valid dates, a real bed, an occupied bed refused, and male and female dorms kept separate.","English, Thai and Chinese text from message files, with a translation check in the verify script, and booking emails.","Vitest unit and integration tests, Playwright end-to-end tests and a Lighthouse CI budget."],decisions:["Protect the last bed in the database: a unique bed-and-night constraint means exactly one insert wins, and a test races two bookings with Promise.all to prove it.","A written design system (DESIGN.md) as the source of truth: colour tokens only, and a contrast table that bans the two accent colours as text.","Quiet Ayutthaya heritage instead of tourist clich\xE9s: celadon and temple gold as small accents on a calm cream base."]},zh:{kicker:"\u8A02\u623F\u7CFB\u7D71 \xB7 \u5927\u57CE\u5E9C\u7684\u5171\u4EAB\u5DE5\u4F5C\u7A7A\u9593\u9752\u65C5",outcome:"\u623F\u5BA2\u53EF\u4EE5\u9023\u7E8C\u8A02\u597D\u5E7E\u665A\u7684\u5E8A\u4F4D\uFF1B\u8CC7\u6599\u5EAB\u7D04\u675F\u52A0\u4E0A\u540C\u6642\u6436\u8A02\u7684\u6E2C\u8A66\uFF0C\u4FDD\u8B49\u6700\u5F8C\u4E00\u5F35\u5E8A\u53EA\u6703\u7D66\u5176\u4E2D\u4E00\u500B\u4EBA\u3002",problem:"\u6CF0\u570B\u5927\u57CE\u5E9C\u4E00\u9593\u5C0F\u578B\u5171\u4EAB\u5DE5\u4F5C\u7A7A\u9593\u9752\u65C5\uFF0C\u7528\u82F1\u6587\u3001\u6CF0\u6587\u548C\u4E2D\u6587\u5728\u7DB2\u8DEF\u4E0A\u63A5\u53D7\u5E8A\u4F4D\u9810\u8A02\u3002\u5169\u500B\u4EBA\u7D55\u5C0D\u4E0D\u80FD\u8A02\u5230\u540C\u4E00\u665A\u7684\u540C\u4E00\u5F35\u5E8A\uFF0C\u5C31\u7B97\u4ED6\u5011\u540C\u6642\u6309\u4E0B\u9810\u8A02\u4E5F\u4E00\u6A23\u3002",built:["\u591A\u665A\u9810\u8A02\u5B58\u6210\u6BCF\u5F35\u5E8A\u6BCF\u4E00\u665A\u4E00\u5217\uFF0C\u6709\u5F85\u78BA\u8A8D\u3001\u5E97\u4E3B\u6838\u51C6\u6216\u62D2\u7D55\u3001\u78BA\u8A8D\u548C\u53D6\u6D88\uFF0C\u6BCF\u4E00\u6B65\u90FD\u6709\u6574\u5408\u6E2C\u8A66\u3002","\u8A02\u623F\u6642\u6AA2\u67E5\u898F\u5247\uFF1A\u65E5\u671F\u5408\u7406\u3001\u5E8A\u4F4D\u5B58\u5728\u3001\u5DF2\u88AB\u8A02\u8D70\u7684\u5E8A\u6703\u88AB\u62D2\u7D55\u3001\u7537\u5973\u5BBF\u820D\u5206\u958B\u3002","\u82F1\u6587\u3001\u6CF0\u6587\u3001\u4E2D\u6587\u6587\u5B57\u4F86\u81EA\u8A0A\u606F\u6A94\uFF0C\u9A57\u8B49\u8173\u672C\u6703\u6AA2\u67E5\u7FFB\u8B6F\uFF1B\u53E6\u6709\u8A02\u623F\u901A\u77E5\u4FE1\u3002","Vitest \u55AE\u5143\u8207\u6574\u5408\u6E2C\u8A66\u3001Playwright \u7AEF\u5C0D\u7AEF\u6E2C\u8A66\uFF0C\u4EE5\u53CA Lighthouse CI \u6548\u80FD\u9580\u6ABB\u3002"],decisions:["\u5728\u8CC7\u6599\u5EAB\u88E1\u4FDD\u8B77\u6700\u5F8C\u4E00\u5F35\u5E8A\uFF1A\u5E8A\u4F4D\u52A0\u65E5\u671F\u7684\u552F\u4E00\u7D04\u675F\u8B93\u53EA\u6709\u4E00\u7B46\u5BEB\u5165\u6210\u529F\uFF0C\u518D\u7528 Promise.all \u540C\u6642\u9001\u51FA\u5169\u7B46\u9810\u8A02\u7684\u6E2C\u8A66\u4F86\u8B49\u660E\u3002","\u5BEB\u6210\u6587\u4EF6\u7684\u8A2D\u8A08\u7CFB\u7D71\uFF08DESIGN.md\uFF09\u662F\u552F\u4E00\u6A19\u6E96\uFF1A\u53EA\u7528\u8272\u5F69\u8B8A\u6578\uFF0C\u5C0D\u6BD4\u8868\u7981\u6B62\u5169\u500B\u9EDE\u7DB4\u8272\u7576\u6587\u5B57\u3002","\u5B89\u975C\u7684\u5927\u57CE\u53E4\u90FD\u98A8\u683C\uFF0C\u4E0D\u7528\u89C0\u5149\u523B\u677F\u5370\u8C61\uFF1A\u9752\u74F7\u7DA0\u548C\u5BFA\u5EDF\u91D1\u53EA\u7576\u5C0F\u9EDE\u7DB4\uFF0C\u5E95\u8272\u662F\u5E73\u975C\u7684\u7C73\u767D\u3002"]}}},{id:"neoquest.nvim",title:"NeoQuest",repository:"https://github.com/Sheng-wei-Tsai/neoquest.nvim",question:"How can learners practise an editing skill inside their own Neovim setup?",evidence:"https://github.com/Sheng-wei-Tsai/neoquest.nvim/blob/4fa8b20a59115714f78bc1e229fef03becd462f2/lua/neoquest/validator.lua",domain:"Developer tools",summary:"Practise editing inside Neovim. Missions check the live buffer and save progress locally, so learners can use their own editor setup.",stack:"Lua \xB7 Neovim \xB7 Event-driven validation",live:null,x:31,stop:"Milk bar",featured:8,image:null,links:{source:"https://github.com/Sheng-wei-Tsai/neoquest.nvim",evidence:"https://github.com/Sheng-wei-Tsai/neoquest.nvim/blob/4fa8b20a59115714f78bc1e229fef03becd462f2/lua/neoquest/validator.lua"},case_stack:"Lua \xB7 Neovim \xB7 plenary.nvim tests",snippet:"terminal",case:{en:{kicker:"Developer tools \xB7 Neovim plugin",outcome:"Learn Neovim through 12 chapters of missions that check real edits in your own editor, with your own plugins.",problem:"Vim tutorials run in a sandbox, so the skills don't carry over to your own config and plugins.",built:["12 chapters, from survival mode to LSP and Git workflows, with missions that adapt to the plugins you have installed.","Validation on the live buffer: custom checks or line diffs against a goal, run as you edit.","Keystroke scoring with eight anti-pattern detectors, run once when the mission ends.","An optional AI coach on local Ollama or any OpenAI-compatible endpoint, called in the background."],decisions:["Real buffers, not a sandbox: missions run in your own Neovim.","Keep keystroke tracking cheap: the key callback only appends to an array, under 1 ms.","Local-first progress in a versioned JSON file, with no account and no telemetry. 151 specs run on Neovim 0.9.5 and stable."]},zh:{kicker:"\u958B\u767C\u8005\u5DE5\u5177 \xB7 Neovim \u5916\u639B",outcome:"\u7528 12 \u7AE0\u4EFB\u52D9\u5B78 Neovim\uFF0C\u5728\u4F60\u81EA\u5DF1\u7684\u7DE8\u8F2F\u5668\u548C\u5916\u639B\u88E1\u6AA2\u67E5\u771F\u6B63\u7684\u7DE8\u8F2F\u3002",problem:"Vim \u6559\u5B78\u90FD\u5728\u6C99\u76D2\u88E1\u8DD1\uFF0C\u5B78\u5230\u7684\u6280\u5DE7\u642C\u4E0D\u56DE\u4F60\u81EA\u5DF1\u7684\u8A2D\u5B9A\u548C\u5916\u639B\u3002",built:["12 \u7AE0\uFF0C\u5F9E\u6C42\u751F\u6A21\u5F0F\u5230 LSP \u548C Git \u5DE5\u4F5C\u6D41\u7A0B\uFF0C\u4EFB\u52D9\u6703\u4F9D\u4F60\u88DD\u7684\u5916\u639B\u8ABF\u6574\u3002","\u76F4\u63A5\u6AA2\u67E5\u6B63\u5728\u7DE8\u8F2F\u7684\u7DE9\u885D\u5340\uFF1A\u81EA\u8A02\u6AA2\u67E5\u6216\u8207\u76EE\u6A19\u9010\u884C\u6BD4\u5C0D\uFF0C\u908A\u7DE8\u8F2F\u908A\u9A57\u8B49\u3002","\u6309\u9375\u8A55\u5206\u52A0\u4E0A\u516B\u7A2E\u58DE\u7FD2\u6163\u5075\u6E2C\uFF0C\u4EFB\u52D9\u7D50\u675F\u6642\u624D\u8A08\u7B97\u4E00\u6B21\u3002","\u53EF\u9078\u7684 AI \u6559\u7DF4\uFF0C\u4F7F\u7528\u672C\u5730 Ollama \u6216\u4EFB\u4F55\u76F8\u5BB9 OpenAI \u7684\u7AEF\u9EDE\uFF0C\u5728\u80CC\u666F\u547C\u53EB\u3002"],decisions:["\u771F\u6B63\u7684\u7DE9\u885D\u5340\uFF0C\u4E0D\u662F\u6C99\u76D2\uFF1A\u4EFB\u52D9\u5728\u4F60\u81EA\u5DF1\u7684 Neovim \u88E1\u8DD1\u3002","\u6309\u9375\u8FFD\u8E64\u8981\u8F15\uFF1A\u6309\u9375\u56DE\u547C\u53EA\u628A\u6309\u9375\u52A0\u9032\u9663\u5217\uFF0C\u4E0D\u5230 1 \u6BEB\u79D2\u3002","\u9032\u5EA6\u5B58\u5728\u672C\u6A5F\u3001\u6709\u7248\u672C\u865F\u7684 JSON \u6A94\uFF0C\u4E0D\u7528\u5E33\u865F\u3001\u6C92\u6709\u8FFD\u8E64\u3002151 \u500B\u6E2C\u8A66\u5728 Neovim 0.9.5 \u548C stable \u4E0A\u8DD1\u3002"]}}},{id:"rebuild_motor_studio_ecommerce",title:"Haofada Motor Studio",repository:"https://github.com/Sheng-wei-Tsai/rebuild_motor_studio_ecommerce",question:"How does a motorcycle shop track compatible parts and stock after a sale?",evidence:"https://github.com/Sheng-wei-Tsai/rebuild_motor_studio_ecommerce/blob/0fbc282dead63326a8588dbb9c0a6a0ecf2441a1/tests/unit/materials.test.ts",domain:"Retail operations",summary:"Explore a Taipei motorcycle shop\u2019s services, used bikes and booking enquiries. Behind the counter, the inventory workflow connects parts, compatible bikes and stock movements.",stack:"TypeScript \xB7 Next.js \xB7 Supabase",live:"https://motor-studio-ecommerce.vercel.app/",x:5.05,stop:"Motor studio",featured:3,image:"rebuild_motor_studio_ecommerce.jpg",links:{live:"https://motor-studio-ecommerce.vercel.app/",source:"https://github.com/Sheng-wei-Tsai/rebuild_motor_studio_ecommerce",evidence:"https://github.com/Sheng-wei-Tsai/rebuild_motor_studio_ecommerce/blob/0fbc282dead63326a8588dbb9c0a6a0ecf2441a1/tests/unit/materials.test.ts"},case_stack:"Next.js \xB7 TypeScript \xB7 Supabase \xB7 Playwright \xB7 Vercel",case:{en:{kicker:"Retail operations \xB7 a motorcycle shop in Taipei",outcome:"A mobile-first site for a Taipei motorcycle shop, rebuilt as a tested Next.js app with bookings and a parts inventory workflow.",problem:"A neighbourhood motorcycle service shop in Taipei needed a site that shows its services, used bikes and hours on a phone, takes booking enquiries, and keeps track of parts and stock behind the counter.",built:["Seven pages: home, services (nine services with prices and durations), parts shop, used bikes with filters and a detail page, a four-step booking flow, about and contact.","A move from the design prototype into a production Next.js and TypeScript app.","An inventory workflow that links parts, compatible bikes and stock movements.","A chat widget with six quick replies and answers in Chinese and English."],decisions:["Lock the design tokens (paper, ink, brand red, brass) before building pages, so the prototype and the app look the same.","Every push to the main branch deploys on Vercel and applies new Supabase migrations through a GitHub workflow; pull requests get preview deploys.","Typecheck, lint, unit tests, Playwright end-to-end tests and a build as the quality gate."]},zh:{kicker:"\u96F6\u552E\u71DF\u904B \xB7 \u53F0\u5317\u7684\u6A5F\u8ECA\u884C",outcome:"\u70BA\u53F0\u5317\u4E00\u9593\u6A5F\u8ECA\u884C\u505A\u7684\u624B\u6A5F\u512A\u5148\u7DB2\u7AD9\uFF0C\u91CD\u5BEB\u6210\u6709\u6E2C\u8A66\u7684 Next.js \u61C9\u7528\uFF0C\u5305\u542B\u9810\u7D04\u548C\u96F6\u4EF6\u5EAB\u5B58\u6D41\u7A0B\u3002",problem:"\u53F0\u5317\u4E00\u9593\u793E\u5340\u6A5F\u8ECA\u884C\u9700\u8981\u4E00\u500B\u7DB2\u7AD9\uFF1A\u5728\u624B\u6A5F\u4E0A\u5C31\u770B\u5F97\u5230\u670D\u52D9\u3001\u4E8C\u624B\u8ECA\u548C\u71DF\u696D\u6642\u9593\uFF0C\u80FD\u63A5\u53D7\u9810\u7D04\uFF0C\u6AC3\u6AAF\u5F8C\u9762\u9084\u8981\u7BA1\u96F6\u4EF6\u548C\u5EAB\u5B58\u3002",built:["\u4E03\u500B\u9801\u9762\uFF1A\u9996\u9801\u3001\u670D\u52D9\uFF08\u4E5D\u9805\u670D\u52D9\u9644\u50F9\u683C\u8207\u6642\u9593\uFF09\u3001\u96F6\u4EF6\u5546\u5E97\u3001\u53EF\u7BE9\u9078\u7684\u4E8C\u624B\u8ECA\u548C\u8A73\u7D30\u9801\u3001\u56DB\u6B65\u9A5F\u9810\u7D04\u3001\u95DC\u65BC\u6211\u5011\u3001\u806F\u7D61\u8CC7\u8A0A\u3002","\u5F9E\u8A2D\u8A08\u539F\u578B\u642C\u5230\u6B63\u5F0F\u7684 Next.js + TypeScript \u61C9\u7528\u3002","\u628A\u96F6\u4EF6\u3001\u9069\u7528\u8ECA\u6B3E\u548C\u5EAB\u5B58\u7570\u52D5\u4E32\u5728\u4E00\u8D77\u7684\u5EAB\u5B58\u6D41\u7A0B\u3002","\u6709\u516D\u500B\u5FEB\u901F\u56DE\u8986\u3001\u4E2D\u82F1\u6587\u56DE\u7B54\u7684\u804A\u5929\u5C0F\u5DE5\u5177\u3002"],decisions:["\u5148\u9396\u5B9A\u8A2D\u8A08\u8B8A\u6578\uFF08\u7D19\u8272\u3001\u58A8\u8272\u3001\u54C1\u724C\u7D05\u3001\u9EC3\u9285\uFF09\uFF0C\u518D\u505A\u9801\u9762\uFF0C\u8B93\u539F\u578B\u548C\u6B63\u5F0F\u7248\u9577\u5F97\u4E00\u6A23\u3002","\u6BCF\u6B21\u63A8\u5230\u4E3B\u5206\u652F\u5C31\u5728 Vercel \u90E8\u7F72\uFF0C\u4E26\u900F\u904E GitHub \u5DE5\u4F5C\u6D41\u7A0B\u5957\u7528\u65B0\u7684 Supabase \u8CC7\u6599\u5EAB\u9077\u79FB\uFF1BPR \u6709\u9810\u89BD\u90E8\u7F72\u3002","\u578B\u5225\u6AA2\u67E5\u3001lint\u3001\u55AE\u5143\u6E2C\u8A66\u3001Playwright \u7AEF\u5C0D\u7AEF\u6E2C\u8A66\u548C\u5EFA\u7F6E\uFF0C\u5168\u90E8\u901A\u904E\u624D\u7B97\u904E\u95DC\u3002"]}}},{id:"bank-rate-radar",title:"Bank Rate Radar",repository:"https://github.com/Sheng-wei-Tsai/bank-rate-radar",featured:4,image:"bank-rate-radar.jpg",links:{live:"https://pcvaw5j25zdp2wkfwloe6i66tq0xdivl.lambda-url.ap-southeast-2.on.aws/",source:"https://github.com/Sheng-wei-Tsai/bank-rate-radar"},case_stack:"Python \xB7 FastAPI \xB7 SQLite and Postgres \xB7 AWS Lambda \xB7 S3 \xB7 CloudFormation",case:{en:{kicker:"Data engineering \xB7 AWS for about $0 a month",outcome:"Every Australian bank's home-loan and savings rates from the Consumer Data Right APIs, refreshed daily, with every rate change kept.",problem:"Every Australian bank publishes its products and rates through public Consumer Data Right (CDR) APIs. They are free but hard to use across banks: each supports different API versions, names the same things differently and mixes rates that look comparable but aren't.",built:["A daily ingest of all 115 banks in the CDR Register (about 22,700 rates) with version negotiation, paging, retries and per-bank isolation.","A normaliser that classifies LVR and balance tiers, ranks deposit and lending rates separately and skips impossible rates, each case tested on saved real bank responses.","A FastAPI service for the cheapest rates by loan type and LVR, this week's rate changes in basis points and each rate's history, plus a framework-free web page.","45 tests, run in CI on both SQLite and Postgres."],decisions:["Store changes, not snapshots: a history row is written only when a rate moves.","One SQLite file in S3 instead of a database server, because there is one writer a day. No RDS, NAT gateway or load balancer; the API is a free Lambda function URL.","A partial read never withdraws rates, and one bank failing never stops the others."]},zh:{kicker:"\u8CC7\u6599\u5DE5\u7A0B \xB7 \u6BCF\u6708\u7D04 0 \u7F8E\u5143\u7684 AWS",outcome:"\u5F9E\u6D88\u8CBB\u8005\u8CC7\u6599\u6B0A\uFF08CDR\uFF09API \u6293\u4E0B\u5168\u6FB3\u6D32\u9280\u884C\u7684\u623F\u8CB8\u548C\u5B58\u6B3E\u5229\u7387\uFF0C\u6BCF\u5929\u66F4\u65B0\uFF0C\u6BCF\u4E00\u6B21\u5229\u7387\u8B8A\u52D5\u90FD\u4FDD\u7559\u3002",problem:"\u6FB3\u6D32\u6BCF\u5BB6\u9280\u884C\u90FD\u8981\u900F\u904E\u516C\u958B\u7684\u6D88\u8CBB\u8005\u8CC7\u6599\u6B0A\uFF08CDR\uFF09API \u516C\u5E03\u7522\u54C1\u548C\u5229\u7387\u3002\u9019\u4E9B API \u514D\u8CBB\uFF0C\u4F46\u8DE8\u9280\u884C\u5F88\u96E3\u7528\uFF1A\u6BCF\u5BB6\u652F\u63F4\u7684 API \u7248\u672C\u4E0D\u540C\uFF0C\u540C\u4E00\u4EF6\u4E8B\u53EB\u6CD5\u4E0D\u540C\uFF0C\u770B\u8D77\u4F86\u80FD\u6BD4\u8F03\u7684\u5229\u7387\u5176\u5BE6\u4E0D\u80FD\u6BD4\u3002",built:["\u6BCF\u5929\u8B80\u53D6 CDR \u540D\u518A\u4E0A\u5168\u90E8 115 \u5BB6\u9280\u884C\uFF08\u7D04 22,700 \u7B46\u5229\u7387\uFF09\uFF0C\u8655\u7406\u7248\u672C\u5354\u5546\u3001\u5206\u9801\u3001\u91CD\u8A66\uFF0C\u800C\u4E14\u6BCF\u5BB6\u9280\u884C\u4E92\u4E0D\u5F71\u97FF\u3002","\u6B63\u898F\u5316\u7A0B\u5F0F\u6703\u5206\u985E\u8CB8\u6B3E\u6210\u6578\u548C\u5B58\u6B3E\u9918\u984D\u7D1A\u8DDD\u3001\u5206\u958B\u6392\u540D\u5B58\u6B3E\u8207\u8CB8\u6B3E\u5229\u7387\u3001\u7565\u904E\u4E0D\u53EF\u80FD\u7684\u5229\u7387\uFF0C\u6BCF\u7A2E\u60C5\u6CC1\u90FD\u7528\u5B58\u4E0B\u4F86\u7684\u771F\u5BE6\u9280\u884C\u56DE\u61C9\u6E2C\u8A66\u3002","FastAPI \u670D\u52D9\uFF1A\u4F9D\u8CB8\u6B3E\u985E\u578B\u548C\u6210\u6578\u627E\u6700\u4F4E\u5229\u7387\u3001\u672C\u9031\u5229\u7387\u8B8A\u52D5\uFF08\u57FA\u9EDE\uFF09\u3001\u55AE\u4E00\u5229\u7387\u7684\u6B77\u53F2\uFF0C\u52A0\u4E0A\u4E0D\u7528\u6846\u67B6\u7684\u7DB2\u9801\u3002","45 \u500B\u6E2C\u8A66\uFF0CCI \u5728 SQLite \u548C Postgres \u4E0A\u5404\u8DD1\u4E00\u6B21\u3002"],decisions:["\u53EA\u5B58\u8B8A\u52D5\uFF0C\u4E0D\u5B58\u5FEB\u7167\uFF1A\u5229\u7387\u6709\u8B8A\u624D\u5BEB\u4E00\u7B46\u6B77\u53F2\u3002","\u7528 S3 \u88E1\u7684\u4E00\u500B SQLite \u6A94\u53D6\u4EE3\u8CC7\u6599\u5EAB\u4F3A\u670D\u5668\uFF0C\u56E0\u70BA\u4E00\u5929\u53EA\u6709\u4E00\u6B21\u5BEB\u5165\u3002\u4E0D\u9700\u8981 RDS\u3001NAT gateway \u6216\u8CA0\u8F09\u5E73\u8861\u5668\uFF1BAPI \u662F\u514D\u8CBB\u7684 Lambda function URL\u3002","\u53EA\u8B80\u5230\u4E00\u90E8\u5206\u6642\u7D55\u4E0D\u4E0B\u67B6\u5229\u7387\uFF1B\u4E00\u5BB6\u9280\u884C\u5931\u6557\u4E0D\u6703\u5F71\u97FF\u5176\u4ED6\u9280\u884C\u3002"]}}},{id:"agentic-frontend-dev-with-codex",title:"agentic-frontend-dev-with-codex",repository:"https://github.com/Sheng-wei-Tsai/agentic-frontend-dev-with-codex"},{id:"AI-powered-application-tracking-system",title:"AI-powered-application-tracking-system",repository:"https://github.com/Sheng-wei-Tsai/AI-powered-application-tracking-system"},{id:"bookbot",title:"bookbot",repository:"https://github.com/Sheng-wei-Tsai/bookbot"},{id:"bookthing_jetbrain",title:"bookthing_jetbrain",repository:"https://github.com/Sheng-wei-Tsai/bookthing_jetbrain"},{id:"build-an-ai-agent-in-python",title:"build-an-ai-agent-in-python",repository:"https://github.com/Sheng-wei-Tsai/build-an-ai-agent-in-python"},{id:"build-static-site-generator",title:"build-static-site-generator",repository:"https://github.com/Sheng-wei-Tsai/build-static-site-generator"},{id:"citr-v9-project",title:"citr-v9-project",repository:"https://github.com/Sheng-wei-Tsai/citr-v9-project"},{id:"devfolio-advisor",title:"Devfolio Advisor",repository:"https://github.com/Sheng-wei-Tsai/devfolio-advisor",featured:7,image:"devfolio-advisor.jpg",links:{live:"https://devfolio-advisor.vercel.app/demo",source:"https://github.com/Sheng-wei-Tsai/devfolio-advisor"},case_stack:"Next.js 16 \xB7 React 19 \xB7 TypeScript \xB7 Claude \xB7 Supabase \xB7 Tailwind",case:{en:{kicker:"AI evaluation \xB7 Next.js",outcome:"Feedback on a GitHub portfolio from three AI advisors, with every review checked against the code it cites.",problem:"AI code reviews can cite files that don't exist. A portfolio reviewer is only useful if each piece of advice is grounded in the repository and survives the next run.",built:["GitHub sign-in that fetches up to 12 prioritised source files per repository within an 18,000-character budget.","Three advisors (frontend, backend and UX) with retries and backoff when the model is overloaded.","A public review workbench at /demo with no sign-in: run six output-contract checks and watch a review with made-up file paths fail.","A checklist that merges new advice without wiping finished tasks, saved in the browser and in Supabase."],decisions:["One shared evaluator for the browser workbench, 13 unit tests and a CI fixture runner that fails on regressions.","Non-streaming model calls with retries, for reliable serverless runs.","Protected routes require an HTTP-only token cookie; npm audit reports 0 vulnerabilities."]},zh:{kicker:"AI \u8A55\u4F30 \xB7 Next.js",outcome:"\u4E09\u4F4D AI \u9867\u554F\u6AA2\u8996\u4F60\u7684 GitHub \u4F5C\u54C1\u96C6\uFF0C\u6BCF\u4E00\u5247\u5EFA\u8B70\u90FD\u6703\u5C0D\u7167\u5B83\u5F15\u7528\u7684\u7A0B\u5F0F\u78BC\u6AA2\u67E5\u3002",problem:"AI \u7A0B\u5F0F\u78BC\u5BE9\u67E5\u53EF\u80FD\u5F15\u7528\u6839\u672C\u4E0D\u5B58\u5728\u7684\u6A94\u6848\u3002\u4F5C\u54C1\u96C6\u9867\u554F\u8981\u6709\u7528\uFF0C\u6BCF\u4E00\u689D\u5EFA\u8B70\u90FD\u5F97\u6839\u64DA\u5BE6\u969B\u7684\u7A0B\u5F0F\u5EAB\uFF0C\u800C\u4E14\u4E0B\u6B21\u518D\u8DD1\u9084\u7AD9\u5F97\u4F4F\u3002",built:["GitHub \u767B\u5165\u5F8C\uFF0C\u6BCF\u500B\u7A0B\u5F0F\u5EAB\u6700\u591A\u6293 12 \u500B\u512A\u5148\u6A94\u6848\uFF0C\u7E3D\u9577\u5EA6\u4E0A\u9650 18,000 \u5B57\u5143\u3002","\u524D\u7AEF\u3001\u5F8C\u7AEF\u3001UX \u4E09\u4F4D\u9867\u554F\uFF0C\u6A21\u578B\u904E\u8F09\u6642\u6703\u91CD\u8A66\u4E26\u9000\u907F\u3002","\u516C\u958B\u7684\u5BE9\u67E5\u5DE5\u4F5C\u53F0 /demo\uFF0C\u4E0D\u7528\u767B\u5165\uFF1A\u8DD1\u516D\u9805\u8F38\u51FA\u898F\u683C\u6AA2\u67E5\uFF0C\u770B\u4E00\u4EFD\u634F\u9020\u6A94\u6848\u8DEF\u5F91\u7684\u5BE9\u67E5\u600E\u9EBC\u88AB\u6293\u51FA\u4F86\u3002","\u5F85\u8FA6\u6E05\u55AE\u6703\u5408\u4F75\u65B0\u5EFA\u8B70\uFF0C\u4E0D\u6703\u6E05\u6389\u5DF2\u5B8C\u6210\u7684\u9805\u76EE\uFF0C\u5B58\u5728\u700F\u89BD\u5668\u548C Supabase\u3002"],decisions:["\u700F\u89BD\u5668\u5DE5\u4F5C\u53F0\u300113 \u500B\u55AE\u5143\u6E2C\u8A66\u548C CI \u7BC4\u4F8B\u6AA2\u67E5\u5171\u7528\u540C\u4E00\u500B\u8A55\u4F30\u5668\uFF0C\u9000\u6B65\u5C31\u5931\u6557\u3002","\u6A21\u578B\u547C\u53EB\u4E0D\u7528\u4E32\u6D41\u4E26\u52A0\u4E0A\u91CD\u8A66\uFF0C\u5728 serverless \u4E0A\u66F4\u7A69\u5B9A\u3002","\u53D7\u4FDD\u8B77\u7684\u8DEF\u7531\u9700\u8981 HTTP-only \u6B0A\u6756 cookie\uFF1Bnpm audit \u56DE\u5831 0 \u500B\u6F0F\u6D1E\u3002"]}}},{id:"filmpire_henry",title:"filmpire_henry",repository:"https://github.com/Sheng-wei-Tsai/filmpire_henry"},{id:"frontendmasters_c-_basics",title:"frontendmasters_c-_basics",repository:"https://github.com/Sheng-wei-Tsai/frontendmasters_c-_basics"},{id:"henryClaw",title:"henryClaw",repository:"https://github.com/Sheng-wei-Tsai/henryClaw"},{id:"learn-ai-coding-starter",title:"learn-ai-coding-starter",repository:"https://github.com/Sheng-wei-Tsai/learn-ai-coding-starter"},{id:"learnforge",title:"LearnForge",repository:"https://github.com/Sheng-wei-Tsai/learnforge",featured:5,image:"learnforge.jpg",links:{live:"https://learnforge-alpha.vercel.app/?lang=en",source:"https://github.com/Sheng-wei-Tsai/learnforge"},case_stack:"Rust \xB7 Tauri v2 \xB7 SQLite FTS5 \xB7 TypeScript \xB7 Gemini \xB7 Ollama",case:{en:{kicker:"AI agents \xB7 native macOS app",outcome:"A native macOS learning agent that turns engineering sources into wiki cards with spaced-repetition reviews, behind an anti-slop filter.",problem:"Learning from engineering feeds means wading through clickbait and AI hype, then forgetting what you read. Running local models on a laptop can also overheat it or send data where it should not go.",built:["A Rust workspace of 11 crates with a Tauri v2 desktop and menu-bar app and a CLI.","A two-stage anti-slop filter: a deterministic pre-filter, then an LLM judge that keeps only items scoring 65 out of 100 or more.","Obsidian wiki cards with Mermaid diagrams and real production case studies, reviewed with FSRS on days 1, 3, 7 and 21.","A resource and thermal guard that reads macOS kernel metrics and throttles local models, and a local MCP server with four tools."],decisions:["Hybrid AI routing: a cloud model first, local Ollama only when the machine has room.","One SQLite file with FTS5 search and code-aware tokenising; vector search is the next step.","Import YouTube subscriptions from a Google Takeout file and follow them by RSS, with no API quota."]},zh:{kicker:"AI \u4EE3\u7406 \xB7 \u539F\u751F macOS \u61C9\u7528",outcome:"\u539F\u751F macOS \u5B78\u7FD2\u4EE3\u7406\uFF1A\u628A\u5DE5\u7A0B\u8CC7\u8A0A\u4F86\u6E90\u6574\u7406\u6210\u77E5\u8B58\u5361\u7247\uFF0C\u7528\u9593\u9694\u91CD\u8907\u8907\u7FD2\uFF0C\u524D\u9762\u9084\u6709\u4E00\u9053\u904E\u6FFE\u5783\u573E\u5167\u5BB9\u7684\u95DC\u5361\u3002",problem:"\u5F9E\u5DE5\u7A0B\u8CC7\u8A0A\u4F86\u6E90\u5B78\u7FD2\uFF0C\u5E38\u8981\u5148\u7FFB\u904E\u4E00\u5806\u6A19\u984C\u9EE8\u548C AI \u7092\u4F5C\uFF0C\u8B80\u5B8C\u53C8\u5FD8\u3002\u5728\u7B46\u96FB\u4E0A\u8DD1\u672C\u5730\u6A21\u578B\u4E5F\u53EF\u80FD\u904E\u71B1\uFF0C\u6216\u628A\u8CC7\u6599\u9001\u5230\u4E0D\u8A72\u53BB\u7684\u5730\u65B9\u3002",built:["11 \u500B crate \u7684 Rust \u5DE5\u4F5C\u5340\uFF0C\u5305\u542B Tauri v2 \u684C\u9762\u8207\u9078\u55AE\u5217\u61C9\u7528\u548C CLI\u3002","\u5169\u6BB5\u5F0F\u904E\u6FFE\uFF1A\u5148\u7528\u56FA\u5B9A\u898F\u5247\u521D\u7BE9\uFF0C\u518D\u7531 LLM \u8A55\u5206\uFF0C\u53EA\u7559\u4E0B 65 \u5206\u4EE5\u4E0A\u7684\u5167\u5BB9\u3002","\u9644 Mermaid \u5716\u548C\u771F\u5BE6\u7DDA\u4E0A\u7CFB\u7D71\u6848\u4F8B\u7684 Obsidian \u77E5\u8B58\u5361\u7247\uFF0C\u7528 FSRS \u5728\u7B2C 1\u30013\u30017\u300121 \u5929\u8907\u7FD2\u3002","\u8B80\u53D6 macOS \u6838\u5FC3\u6307\u6A19\u3001\u6703\u81EA\u52D5\u964D\u4F4E\u672C\u5730\u6A21\u578B\u8CA0\u8F09\u7684\u8CC7\u6E90\u8207\u6EAB\u5EA6\u4FDD\u8B77\uFF0C\u4EE5\u53CA\u6709\u56DB\u500B\u5DE5\u5177\u7684\u672C\u5730 MCP \u4F3A\u670D\u5668\u3002"],decisions:["\u6DF7\u5408 AI \u8DEF\u7531\uFF1A\u5148\u7528\u96F2\u7AEF\u6A21\u578B\uFF0C\u96FB\u8166\u6709\u9918\u88D5\u6642\u624D\u7528\u672C\u5730 Ollama\u3002","\u55AE\u4E00 SQLite \u6A94\uFF0C\u7528 FTS5 \u641C\u5C0B\u4E26\u80FD\u5207\u5206\u7A0B\u5F0F\u78BC\u547D\u540D\uFF1B\u4E0B\u4E00\u6B65\u662F\u5411\u91CF\u641C\u5C0B\u3002","\u5F9E Google Takeout \u532F\u5165 YouTube \u8A02\u95B1\uFF0C\u6539\u7528 RSS \u8FFD\u8E64\uFF0C\u4E0D\u5403 API \u914D\u984D\u3002"]}}},{id:"lunchbox",title:"lunchbox",repository:"https://github.com/Sheng-wei-Tsai/lunchbox"},{id:"mobile_movie_app",title:"mobile_movie_app",repository:"https://github.com/Sheng-wei-Tsai/mobile_movie_app"},{id:"my-irv6-project",title:"my-irv6-project",repository:"https://github.com/Sheng-wei-Tsai/my-irv6-project"},{id:"my-zmk-config-sofle",title:"my-zmk-config-sofle",repository:"https://github.com/Sheng-wei-Tsai/my-zmk-config-sofle"},{id:"obsidian-blogs",title:"obsidian-blogs",repository:"https://github.com/Sheng-wei-Tsai/obsidian-blogs"},{id:"ozexplore",title:"OzExplore",repository:"https://github.com/Sheng-wei-Tsai/ozexplore",featured:6,image:null,links:{source:"https://github.com/Sheng-wei-Tsai/ozexplore"},case_stack:"Go \xB7 PostGIS \xB7 Vector tiles \xB7 Docker",snippet:"map",case:{en:{kicker:"Geospatial \xB7 Go API, backend milestone 1",outcome:"A fast map of Australia's mineral deposits and mining tenements from public data, served as vector tiles straight from PostGIS.",problem:"Exploration geologists work with patchy signal. Typical web maps send every polygon to the browser and filter it there, which slows down once thousands of tenements overlap, and many tools cover one state only.",built:["A Go API that serves vector tiles generated in PostGIS (ST_AsMVT), filtered by commodity, state and status.","Search by deposit name: prefix matches first, then typo-tolerant fuzzy matches.","A GeoJSON ingest with one mapping per data source, so every state shares one schema.","Tiles with ETag and Cache-Control headers, 304 responses and an LRU cache; integration tests run the real SQL against PostGIS."],decisions:["Filter in the database on indexed columns, so each filter combination is its own cacheable tile URL.","Store geometry already projected for the map, with GiST and trigram indexes.","Next: a MapLibre front end and offline packs as single PMTiles files."]},zh:{kicker:"\u5730\u7406\u7A7A\u9593 \xB7 Go API\uFF0C\u5F8C\u7AEF\u7B2C\u4E00\u968E\u6BB5",outcome:"\u7528\u516C\u958B\u8CC7\u6599\u505A\u7684\u6FB3\u6D32\u7926\u5E8A\u8207\u63A1\u7926\u6B0A\u5730\u5716\uFF0C\u76F4\u63A5\u5F9E PostGIS \u7522\u751F\u5411\u91CF\u5716\u78DA\uFF0C\u901F\u5EA6\u5F88\u5FEB\u3002",problem:"\u63A2\u52D8\u5730\u8CEA\u5E2B\u5E38\u5728\u6536\u8A0A\u5F88\u5DEE\u7684\u91CE\u5916\u5DE5\u4F5C\u3002\u4E00\u822C\u7DB2\u9801\u5730\u5716\u628A\u6BCF\u500B\u591A\u908A\u5F62\u90FD\u9001\u5230\u700F\u89BD\u5668\u518D\u7BE9\u9078\uFF0C\u4E0A\u5343\u500B\u91CD\u758A\u7684\u7926\u6B0A\u5340\u5C31\u6703\u8B8A\u6162\uFF0C\u800C\u4E14\u5F88\u591A\u5DE5\u5177\u53EA\u6DB5\u84CB\u4E00\u500B\u5DDE\u3002",built:["\u7528 Go \u5BEB\u7684 API\uFF0C\u5F9E PostGIS\uFF08ST_AsMVT\uFF09\u7522\u751F\u5411\u91CF\u5716\u78DA\uFF0C\u53EF\u4F9D\u7926\u7A2E\u3001\u5DDE\u548C\u72C0\u614B\u7BE9\u9078\u3002","\u4F9D\u7926\u5E8A\u540D\u7A31\u641C\u5C0B\uFF1A\u5148\u627E\u524D\u7DB4\u76F8\u7B26\uFF0C\u518D\u627E\u5BB9\u932F\u7684\u6A21\u7CCA\u6BD4\u5C0D\u3002","GeoJSON \u532F\u5165\uFF0C\u6BCF\u500B\u8CC7\u6599\u4F86\u6E90\u4E00\u4EFD\u5C0D\u61C9\u8A2D\u5B9A\uFF0C\u6240\u6709\u5DDE\u5171\u7528\u540C\u4E00\u500B\u8CC7\u6599\u7D50\u69CB\u3002","\u5716\u78DA\u6709 ETag \u548C Cache-Control\u3001304 \u56DE\u61C9\u548C LRU \u5FEB\u53D6\uFF1B\u6574\u5408\u6E2C\u8A66\u76F4\u63A5\u5C0D PostGIS \u8DD1\u771F\u6B63\u7684 SQL\u3002"],decisions:["\u5728\u8CC7\u6599\u5EAB\u88E1\u7528\u6709\u7D22\u5F15\u7684\u6B04\u4F4D\u7BE9\u9078\uFF0C\u6BCF\u7A2E\u7BE9\u9078\u7D44\u5408\u90FD\u662F\u53EF\u5FEB\u53D6\u7684\u5716\u78DA\u7DB2\u5740\u3002","\u5E7E\u4F55\u8CC7\u6599\u9810\u5148\u8F49\u6210\u5730\u5716\u6295\u5F71\uFF0C\u4E26\u5EFA\u7ACB GiST \u548C trigram \u7D22\u5F15\u3002","\u4E0B\u4E00\u6B65\uFF1AMapLibre \u524D\u7AEF\uFF0C\u4EE5\u53CA\u6253\u5305\u6210\u55AE\u4E00 PMTiles \u6A94\u7684\u96E2\u7DDA\u5730\u5716\u3002"]}}},{id:"personal_blog_with_markdown",title:"personal_blog_with_markdown",repository:"https://github.com/Sheng-wei-Tsai/personal_blog_with_markdown"},{id:"practical-prompt-engineering-code-exercise",title:"practical-prompt-engineering-code-exercise",repository:"https://github.com/Sheng-wei-Tsai/practical-prompt-engineering-code-exercise"},{id:"python-asteroids-game",title:"python-asteroids-game",repository:"https://github.com/Sheng-wei-Tsai/python-asteroids-game"},{id:"todos",title:"todos",repository:"https://github.com/Sheng-wei-Tsai/todos"},{id:"webflyx",title:"webflyx",repository:"https://github.com/Sheng-wei-Tsai/webflyx"}];var Wt={note:"Shared by src/blender/islands.py and the ride. Three.js ground coordinates [x, z]; Blender uses (x, -z). Rects are [x0, x1, z0, z1]. The bike may go anywhere on land a little short of the water, plus the ride polygons (roads, pier and bridge that leave the land), but never inside noride rects (the street's own buildings). Pads are project squares: stop on one and the ride opens its link.",split:8.5,australiaOffset:[40,115],start:[-36.5,2.65],letters:{text:"HENRY TSAI",x:-38,z:9.4},islands:[{name:"\u53F0\u7063",strip:[-42,8.9,-6.2,6.2],noride:[[-42.2,9.1,-6.4,.45]],land:[[-135,16],[-126,13],[-121.4,8],[-121.6,0],[-122.4,-9],[-125.5,-17],[-132,-24],[-124,-22.5],[-111.3,-27],[-93.6,-29],[-68,-33.2],[-37.2,-42.7],[-9.5,-47.2],[18.1,-45.1],[50.1,-42.2],[65,-49.1],[77.4,-53.8],[79.9,-45.4],[65.7,-28.2],[60.3,-21.8],[59.8,-10.8],[57.2,5.5],[39.9,25.3],[31,36.2],[18.3,37.8],[-1.6,45.2],[-28.6,44.3],[-45.3,44.1],[-73.3,41.4],[-92.4,38.5],[-110.7,34.3],[-128.2,19.7]],ride:[[[-117,-19],[-100,-19],[-100,.6],[-120,.6],[-120.5,-6]],[[-130.5,-1.05],[-119,-1.05],[-119,1.05],[-130.5,1.05]]],blocks:[[-8.9,8.9,-7,.4],[-6,18,11,26],[-96,-88,24,31]],runway:{x0:-48,x1:2,z:32,touchdown:-44,liftoff:-40,park:-12,apron:[-44,-10,26.6,28.5]},roads:[[-104,-41.92,.1,6.1],[8.85,46,.1,6.1],[-23,-19,6.1,26.6]],paved:[[-121,-104,-18,.1],[-104,-84,11.6,15.9],[-81,-47.5,9.6,19.4]],harbour:{pier:[-131,-120.8,-1.2,1.2],lighthouse:[-114,-15],boats:[[-126.5,-5],[-127,5.5],[-124.8,10]]},market:{x0:-104,x1:-84,lane:[12,15.5],gap:[-95,-92]},kiosk:[29,31.6,7.2,9.2],track:{width:4.4,start:23,ctrl:[[-118,20],[-115.3,10.3],[-115.6,-.3],[-111,-10],[-105,-20.5],[-92.8,-23.1],[-66.6,-27.3],[-35.8,-36.8],[-9.2,-41.2],[17.6,-39.1],[51.2,-36.1],[60,-40.5],[67,-41],[65,-33],[54.4,-24.1],[53.8,-11.4],[51.5,2.9],[35.3,21.4],[27.9,30.5],[16.9,31.9],[-2.6,41.4],[-28.5,40.6],[-45,38.1],[-72.6,35.4],[-91.3,34.2],[-108,28.8]]},spine:[[-100,-17],[-70,-19],[-40,-25],[-10,-29],[20,-29],[42,-25],[54,-32]],flat:[[-42,9,-6.2,6.2],[-104,46,.1,6.1],[-48,2,28.5,35.5],[-44,-10,26.6,28.5],[-42,-28,21,26.6],[-104,-84,12,15.9],[-96,-88,22.8,31],[-6,18,11,26],[18.6,22.6,12,15],[10,22.5,-10.6,-6.4],[29,31.6,7.2,9.2],[-81,-47.5,9.6,19.4],[-121,-104,-18,.1],[-115.5,-112.5,-16.5,-13.5],[-23,-19,6.1,26.6],[-44,-30,7,12]]},{name:"\u6FB3\u6D32",strip:[48.64,77,106.15,121.2],noride:[[57.2,77.2,105.9,115.45]],land:[[57.2,84],[84,80],[112,84],[138,96],[156,116],[160,140],[152,166],[134,190],[106,204],[80,208],[62,202],[57.2,192],[57.2,121.15],[76.95,121.15],[76.95,108.85],[57.2,108.85]],bank:[[27,110],[30,90],[48.6,88],[48.6,156],[36,154],[28,134]],ride:[[[57.4,115.45],[141,115.45],[154.5,125],[158,140],[150.5,165],[133,188.5],[106,202.5],[80,206.3],[62.5,200.3],[57.6,191.5]],[[48.4,116.45],[57.6,116.45],[57.6,120.65],[48.4,120.65]],[[28.5,115.45],[48.6,115.45],[48.6,154],[37,152.5],[29,134]]],blocks:[[70,84,134.6,141],[87.5,90.5,136.5,139.5],[118,134,140,150]],runway:{x0:62,x1:108,z:148,touchdown:66,liftoff:70,park:94,apron:[64,100,141,144.5]},roads:[[76.9,141,115.3,121.1],[28.5,48.7,115.3,121.1],[79,83,121.1,134.6],[83,88,130.6,134.6],[84.4,87.4,134.6,141]],paved:[[110,133.5,123.4,134.6]],beach:[[86,198],[128,184],[131,187.5],[106,200.5],[84,204.5]],lifeguard:[110,193.5]}],pads:[{repo:"learnforge",title:"LearnForge",blurb:"A native macOS learning agent with an anti-slop wiki, spaced-repetition reviews and its own MCP server.",stack:"Rust \xB7 Tauri v2 \xB7 MCP",url:"https://github.com/Sheng-wei-Tsai/learnforge",colour:"#d1653c",x:-78,z:15.4},{repo:"neoquest.nvim",title:"NeoQuest",blurb:"Learn Neovim through RPG missions that check real edits in your own editor.",stack:"Lua \xB7 Neovim",url:"https://github.com/Sheng-wei-Tsai/neoquest.nvim",colour:"#4f8a5b",x:-73.4,z:15.4},{repo:"devfolio-advisor",title:"Devfolio Advisor",blurb:"GitHub portfolio feedback from three AI advisors, streamed, with a checklist that persists.",stack:"Next.js \xB7 Supabase \xB7 AI",url:"https://github.com/Sheng-wei-Tsai/devfolio-advisor",colour:"#3d6f9e",x:-68.8,z:15.4},{repo:"rebuild_motor_studio_ecommerce",title:"Haofada Motor Studio",blurb:"A Taipei motorcycle shop: services, used bikes and a parts-to-stock inventory workflow.",stack:"TypeScript \xB7 Next.js \xB7 Supabase",url:"https://github.com/Sheng-wei-Tsai/rebuild_motor_studio_ecommerce",colour:"#a8413a",x:-64.2,z:15.4},{repo:"ann-hostel-ayutthaya",title:"UNIT 2 Hostel",blurb:"Hostel bookings across nights, with a concurrency test guarding the last bed.",stack:"Next.js \xB7 PostgreSQL",url:"https://github.com/Sheng-wei-Tsai/ann-hostel-ayutthaya",colour:"#c48a2c",x:-59.6,z:15.4},{repo:"ozexplore",title:"OzExplore",blurb:"A fast map of Australia's mineral deposits and mining tenements, served as vector tiles straight from PostGIS.",stack:"Go \xB7 PostGIS \xB7 Vector tiles",url:"https://github.com/Sheng-wei-Tsai/ozexplore",colour:"#8a6a3c",x:-55,z:15.4},{repo:"Sheng-wei-Tsai",title:"All my repositories",blurb:"Everything else I build, learn and ship lives on GitHub.",stack:"github.com/Sheng-wei-Tsai",url:"https://github.com/Sheng-wei-Tsai",colour:"#2b2f33",x:-50.4,z:15.4},{repo:"gradland",title:"Gradland",blurb:"Career tools for international IT graduates in Australia, with evaluated AI r\xE9sum\xE9 feedback.",stack:"Next.js \xB7 Supabase \xB7 LLM evals",url:"https://github.com/Sheng-wei-Tsai/gradland-showcase",colour:"#2f7d78",x:114,z:130.4},{repo:"bank-rate-radar",title:"Bank Rate Radar",blurb:"Australian home-loan and savings rates from the Consumer Data Right APIs, with change history.",stack:"Python \xB7 FastAPI \xB7 Postgres",url:"https://github.com/Sheng-wei-Tsai/bank-rate-radar",colour:"#7a4f9a",x:121.5,z:130.4},{repo:"two-shores-portfolio",title:"This world",blurb:"The source of this ride: Blender scripts, Three.js and cannon-es physics.",stack:"JavaScript \xB7 Three.js \xB7 Blender",url:"https://github.com/Sheng-wei-Tsai/two-shores-portfolio",colour:"#b5523b",x:129,z:130.4}]};var wp=0,Tu=1,Tp=2;var fr=1,Ap=2,mo=3,pi=0,On=1,nn=2,Hi=0,ir=1,pr=2,Au=3,Eu=4,Ep=5;var Ps=100,Cp=101,Rp=102,Ip=103,Pp=104,Lp=200,Np=201,Fp=202,Dp=203,Il=204,Pl=205,Bp=206,Up=207,Op=208,zp=209,kp=210,Vp=211,Gp=212,Hp=213,Wp=214,Ll=0,Nl=1,Fl=2,sr=3,Dl=4,Bl=5,Jr=6,Ul=7,rc=0,qp=1,Xp=2,gi=0,Cu=1,Ru=2,Iu=3,ba=4,Pu=5,Lu=6,Nu=7,uu="attached",Yp="detached",Fu=300,Ds=301,mr=302,oc=303,ac=304,Ma=306,Ls=1e3,ni=1001,Qr=1002,Qt=1003,lc=1004;var gr=1005;var en=1006,go=1007;var xi=1008;var Wn=1009,Du=1010,Bu=1011,xo=1012,cc=1013,vi=1014,Kn=1015,Wi=1016,hc=1017,uc=1018,vo=1020,Uu=35902,Ou=35899,zu=1021,ku=1022,$n=1023,Fi=1026,Bs=1027,dc=1028,fc=1029,Us=1030,pc=1031;var mc=1033,Sa=33776,wa=33777,Ta=33778,Aa=33779,gc=35840,xc=35841,vc=35842,yc=35843,_c=36196,bc=37492,Mc=37496,Sc=37488,wc=37489,Ea=37490,Tc=37491,Ac=37808,Ec=37809,Cc=37810,Rc=37811,Ic=37812,Pc=37813,Lc=37814,Nc=37815,Fc=37816,Dc=37817,Bc=37818,Uc=37819,Oc=37820,zc=37821,kc=36492,Vc=36494,Gc=36495,Hc=36283,Wc=36284,Ca=36285,qc=36286;var rr=2300,or=2301,Rl=2302,du=2303,fu=2400,pu=2401,mu=2402,jp=2500;var Vu=0,Ra=1,yo=2,Zp=3200;var Ia=0,Kp=1,ms="",Ut="srgb",Dn="srgb-linear",Jo="linear",It="srgb";var nr=7680;var gu=519,$p=512,Jp=513,Qp=514,Xc=515,em=516,tm=517,Yc=518,nm=519,Ol=35044,Gu=35048;var Hu="300 es",di=2e3,eo=2001;function m0(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function g0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function to(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function im(){let r=to("canvas");return r.style.display="block",r}var kf={},no=null;function Qo(...r){let e="THREE."+r.shift();no?no("log",e,...r):console.log(e,...r)}function sm(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function $e(...r){r=sm(r);let e="THREE."+r.shift();if(no)no("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function nt(...r){r=sm(r);let e="THREE."+r.shift();if(no)no("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function zl(...r){let e=r.join(" ");e in kf||(kf[e]=!0,$e(...r))}function rm(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var om={[Ll]:Nl,[Fl]:Jr,[Dl]:Ul,[sr]:Bl,[Nl]:Ll,[Jr]:Fl,[Ul]:Dl,[Bl]:sr},Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vf=1234567,Ko=Math.PI/180,ar=180/Math.PI;function fi(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[r&255]+Cn[r>>8&255]+Cn[r>>16&255]+Cn[r>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function bt(r,e,t){return Math.max(e,Math.min(t,r))}function Wu(r,e){return(r%e+e)%e}function x0(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function v0(r,e,t){return r!==e?(t-r)/(e-r):0}function $o(r,e,t){return(1-t)*r+t*e}function y0(r,e,t,n){return $o(r,e,1-Math.exp(-t*n))}function _0(r,e=1){return e-Math.abs(Wu(r,e*2)-e)}function b0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function M0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function S0(r,e){return r+Math.floor(Math.random()*(e-r+1))}function w0(r,e){return r+Math.random()*(e-r)}function T0(r){return r*(.5-Math.random())}function A0(r){r!==void 0&&(Vf=r);let e=Vf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function E0(r){return r*Ko}function C0(r){return r*ar}function R0(r){return(r&r-1)===0&&r!==0}function I0(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function P0(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function L0(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),d=s((e-n)/2),u=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*h,c*d,c*u,a*l);break;case"YZY":r.set(c*u,a*h,c*d,a*l);break;case"ZXZ":r.set(c*d,c*u,a*h,a*l);break;case"XZX":r.set(a*h,c*g,c*f,a*l);break;case"YXY":r.set(c*f,a*h,c*g,a*l);break;case"ZYZ":r.set(c*g,c*f,a*h,a*l);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ui(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Nt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ut={DEG2RAD:Ko,RAD2DEG:ar,generateUUID:fi,clamp:bt,euclideanModulo:Wu,mapLinear:x0,inverseLerp:v0,lerp:$o,damp:y0,pingpong:_0,smoothstep:b0,smootherstep:M0,randInt:S0,randFloat:w0,randFloatSpread:T0,seededRandom:A0,degToRad:E0,radToDeg:C0,isPowerOfTwo:R0,ceilPowerOfTwo:I0,floorPowerOfTwo:P0,setQuaternionFromProperEuler:L0,normalize:Nt,denormalize:ui},lt=class r{static{r.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(d!==v||c!==u||l!==f||h!==g){let p=c*u+l*f+h*g+d*v;p<0&&(u=-u,f=-f,g=-g,v=-v,p=-p);let x=1-a;if(p<.9995){let m=Math.acos(p),y=Math.sin(m);x=Math.sin(x*m)/y,a=Math.sin(a*m)/y,c=c*x+u*a,l=l*x+f*a,h=h*x+g*a,d=d*x+v*a}else{c=c*x+u*a,l=l*x+f*a,h=h*x+g*a,d=d*x+v*a;let m=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=m,l*=m,h*=m,d*=m}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-a*f,e[t+2]=l*g+h*f+a*u-c*d,e[t+3]=h*g-a*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(s/2),u=c(n/2),f=c(i/2),g=c(s/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class r{static{r.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+c*l+o*d-a*h,this.y=n+c*h+a*l-s*d,this.z=i+c*d+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zh.copy(this).projectOnVector(e),this.sub(zh)}reflect(e){return this.sub(zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zh=new V,Gf=new bn,ht=class r{static{r.prototype.isMatrix3=!0}constructor(e,t,n,i,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l)}set(e,t,n,i,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=i[0],p=i[3],x=i[6],m=i[1],y=i[4],b=i[7],T=i[2],w=i[5],I=i[8];return s[0]=o*v+a*m+c*T,s[3]=o*p+a*y+c*w,s[6]=o*x+a*b+c*I,s[1]=l*v+h*m+d*T,s[4]=l*p+h*y+d*w,s[7]=l*x+h*b+d*I,s[2]=u*v+f*m+g*T,s[5]=u*p+f*y+g*w,s[8]=u*x+f*b+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*s,f=l*s-o*c,g=t*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(i*l-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=u*v,e[4]=(h*t-i*c)*v,e[5]=(i*s-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(kh.makeScale(e,t)),this}rotate(e){return this.premultiply(kh.makeRotation(-e)),this}translate(e,t){return this.premultiply(kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kh=new ht,Hf=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wf=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N0(){let r={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===It&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(i.r=$r(i.r),i.g=$r(i.g),i.b=$r(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ms?Jo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return zl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return zl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Dn]:{primaries:e,whitePoint:n,transfer:Jo,toXYZ:Hf,fromXYZ:Wf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Hf,fromXYZ:Wf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),r}var xt=N0();function ls(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function $r(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ur,kl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ur===void 0&&(Ur=to("canvas")),Ur.width=e.width,Ur.height=e.height;let i=Ur.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=to("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ls(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ls(t[n]/255)*255):t[n]=ls(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},F0=0,io=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Vh(i[o].image)):s.push(Vh(i[o]))}else s=Vh(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Vh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?kl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var D0=0,Gh=new V,un=class r extends Di{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=ni,i=ni,s=en,o=xi,a=$n,c=Wn,l=r.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=fi(),this.name="",this.source=new io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Gh).x}get height(){return this.source.getSize(Gh).y}get depth(){return this.source.getSize(Gh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Fu;un.DEFAULT_ANISOTROPY=1;var Ft=class r{static{r.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],v=c[2],p=c[6],x=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,b=(f+1)/2,T=(x+1)/2,w=(h+u)/4,I=(d+v)/4,_=(g+p)/4;return y>b&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=w/n,s=I/n):b>T?b<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(b),n=w/i,s=_/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=I/s,i=_/s),this.set(n,i,s,t),this}let m=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(m)<.001&&(m=1),this.x=(p-g)/m,this.y=(d-v)/m,this.z=(u-h)/m,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vl=class extends Di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];let i={width:e,height:t,depth:n.depth},s=new un(i),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new io(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Vl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ea=class extends un{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends un{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var et=class r{static{r.prototype.isMatrix4=!0}constructor(e,t,n,i,s,o,a,c,l,h,d,u,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l,h,d,u,f,g,v,p)}set(e,t,n,i,s,o,a,c,l,h,d,u,f,g,v,p){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=g,x[11]=v,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Or.setFromMatrixColumn(e,0).length(),s=1/Or.setFromMatrixColumn(e,1).length(),o=1/Or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,v=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-v*l,t[9]=-a*c,t[2]=v-u*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,g=l*h,v=l*d;t[0]=u+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,g=l*h,v=l*d;t[0]=u-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,v=a*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+v,t[1]=c*d,t[5]=v*l+u,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-v*d}else if(e.order==="XZY"){let u=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+v,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B0,e,U0)}lookAt(e,t,n){let i=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),ws.crossVectors(n,jn),ws.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),ws.crossVectors(n,jn)),ws.normalize(),il.crossVectors(jn,ws),i[0]=ws.x,i[4]=il.x,i[8]=jn.x,i[1]=ws.y,i[5]=il.y,i[9]=jn.y,i[2]=ws.z,i[6]=il.z,i[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],p=n[10],x=n[14],m=n[3],y=n[7],b=n[11],T=n[15],w=i[0],I=i[4],_=i[8],S=i[12],R=i[1],E=i[5],N=i[9],F=i[13],O=i[2],L=i[6],D=i[10],k=i[14],X=i[3],$=i[7],se=i[11],ae=i[15];return s[0]=o*w+a*R+c*O+l*X,s[4]=o*I+a*E+c*L+l*$,s[8]=o*_+a*N+c*D+l*se,s[12]=o*S+a*F+c*k+l*ae,s[1]=h*w+d*R+u*O+f*X,s[5]=h*I+d*E+u*L+f*$,s[9]=h*_+d*N+u*D+f*se,s[13]=h*S+d*F+u*k+f*ae,s[2]=g*w+v*R+p*O+x*X,s[6]=g*I+v*E+p*L+x*$,s[10]=g*_+v*N+p*D+x*se,s[14]=g*S+v*F+p*k+x*ae,s[3]=m*w+y*R+b*O+T*X,s[7]=m*I+y*E+b*L+T*$,s[11]=m*_+y*N+b*D+T*se,s[15]=m*S+y*F+b*k+T*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],v=e[7],p=e[11],x=e[15],m=c*f-l*u,y=a*f-l*d,b=a*u-c*d,T=o*f-l*h,w=o*u-c*h,I=o*d-a*h;return t*(v*m-p*y+x*b)-n*(g*m-p*T+x*w)+i*(g*y-v*T+x*I)-s*(g*b-v*w+p*I)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],v=e[13],p=e[14],x=e[15],m=t*a-n*o,y=t*c-i*o,b=t*l-s*o,T=n*c-i*a,w=n*l-s*a,I=i*l-s*c,_=h*v-d*g,S=h*p-u*g,R=h*x-f*g,E=d*p-u*v,N=d*x-f*v,F=u*x-f*p,O=m*F-y*N+b*E+T*R-w*S+I*_;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/O;return e[0]=(a*F-c*N+l*E)*L,e[1]=(i*N-n*F-s*E)*L,e[2]=(v*I-p*w+x*T)*L,e[3]=(u*w-d*I-f*T)*L,e[4]=(c*R-o*F-l*S)*L,e[5]=(t*F-i*R+s*S)*L,e[6]=(p*b-g*I-x*y)*L,e[7]=(h*I-u*b+f*y)*L,e[8]=(o*N-a*R+l*_)*L,e[9]=(n*R-t*N-s*_)*L,e[10]=(g*w-v*b+x*m)*L,e[11]=(d*b-h*w-f*m)*L,e[12]=(a*S-o*E-c*_)*L,e[13]=(t*E-n*S+i*_)*L,e[14]=(v*y-g*T-p*m)*L,e[15]=(h*T-d*y+u*m)*L,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,d=a+a,u=s*l,f=s*h,g=s*d,v=o*h,p=o*d,x=a*d,m=c*l,y=c*h,b=c*d,T=n.x,w=n.y,I=n.z;return i[0]=(1-(v+x))*T,i[1]=(f+b)*T,i[2]=(g-y)*T,i[3]=0,i[4]=(f-b)*w,i[5]=(1-(u+x))*w,i[6]=(p+m)*w,i[7]=0,i[8]=(g+y)*I,i[9]=(p-m)*I,i[10]=(1-(u+v))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinant();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Or.set(i[0],i[1],i[2]).length(),a=Or.set(i[4],i[5],i[6]).length(),c=Or.set(i[8],i[9],i[10]).length();s<0&&(o=-o),li.copy(this);let l=1/o,h=1/a,d=1/c;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=d,li.elements[9]*=d,li.elements[10]*=d,t.setFromRotationMatrix(li),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,i,s,o,a=di,c=!1){let l=this.elements,h=2*s/(t-e),d=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===di)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===eo)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=di,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===di)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===eo)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Or=new V,li=new et,B0=new V(0,0,0),U0=new V(1,1,1),ws=new V,il=new V,jn=new V,qf=new et,Xf=new bn,Bi=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var so=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},O0=0,Yf=new V,zr=new bn,ns=new et,sl=new V,Go=new V,z0=new V,k0=new bn,jf=new V(1,0,0),Zf=new V(0,1,0),Kf=new V(0,0,1),$f={type:"added"},V0={type:"removed"},kr={type:"childadded",child:null},Hh={type:"childremoved",child:null},qt=class r extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new V,t=new Bi,n=new bn,i=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new et},normalMatrix:{value:new ht}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(jf,e)}rotateY(e){return this.rotateOnAxis(Zf,e)}rotateZ(e){return this.rotateOnAxis(Kf,e)}translateOnAxis(e,t){return Yf.copy(e).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jf,e)}translateY(e){return this.translateOnAxis(Zf,e)}translateZ(e){return this.translateOnAxis(Kf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sl.copy(e):sl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Go,sl,this.up):ns.lookAt(sl,Go,this.up),this.quaternion.setFromRotationMatrix(ns),i&&(ns.extractRotation(i.matrixWorld),zr.setFromRotationMatrix(ns),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($f),kr.child=e,this.dispatchEvent(kr),kr.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V0),Hh.child=e,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($f),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,e,z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,k0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};qt.DEFAULT_UP=new V(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mt=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},G0={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),x=this._getHandJoint(l,v);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Wh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=xt.workingColorSpace){if(e=Wu(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Wh(o,s,e+1/3),this.g=Wh(o,s,e),this.b=Wh(o,s,e-1/3)}return xt.colorSpaceToWorking(this,i),this}setStyle(e,t=Ut){function n(s){s!==void 0&&parseFloat(s)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=am[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return xt.workingToColorSpace(Rn.copy(this),e),Math.round(bt(Rn.r*255,0,255))*65536+Math.round(bt(Rn.g*255,0,255))*256+Math.round(bt(Rn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,i=Rn.g,s=Rn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Ut){xt.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,i=Rn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ts),this.setHSL(Ts.h+e,Ts.s+t,Ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ts),e.getHSL(rl);let n=$o(Ts.h,rl.h,t),i=$o(Ts.s,rl.s,t),s=$o(Ts.l,rl.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new je;je.NAMES=am;var ta=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ci=new V,is=new V,qh=new V,ss=new V,Vr=new V,Gr=new V,Jf=new V,Xh=new V,Yh=new V,jh=new V,Zh=new Ft,Kh=new Ft,$h=new Ft,Is=class r{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ci.subVectors(e,t),i.cross(ci);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ci.subVectors(i,t),is.subVectors(n,t),qh.subVectors(e,t);let o=ci.dot(ci),a=ci.dot(is),c=ci.dot(qh),l=is.dot(is),h=is.dot(qh),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,ss)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ss.x),c.addScaledVector(o,ss.y),c.addScaledVector(a,ss.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return Zh.setScalar(0),Kh.setScalar(0),$h.setScalar(0),Zh.fromBufferAttribute(e,t),Kh.fromBufferAttribute(e,n),$h.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Zh,s.x),o.addScaledVector(Kh,s.y),o.addScaledVector($h,s.z),o}static isFrontFacing(e,t,n,i){return ci.subVectors(n,t),is.subVectors(e,t),ci.cross(is).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),is.subVectors(this.a,this.b),ci.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Vr.subVectors(i,n),Gr.subVectors(s,n),Xh.subVectors(e,n);let c=Vr.dot(Xh),l=Gr.dot(Xh);if(c<=0&&l<=0)return t.copy(n);Yh.subVectors(e,i);let h=Vr.dot(Yh),d=Gr.dot(Yh);if(h>=0&&d<=h)return t.copy(i);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Vr,o);jh.subVectors(e,s);let f=Vr.dot(jh),g=Gr.dot(jh);if(g>=0&&f<=g)return t.copy(s);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Gr,a);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Jf.subVectors(s,i),a=(d-h)/(d-h+(f-g)),t.copy(i).addScaledVector(Jf,a);let x=1/(p+v+u);return o=v*x,a=u*x,t.copy(n).addScaledVector(Vr,o).addScaledVector(Gr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(s,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ol.copy(n.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ho),al.subVectors(this.max,Ho),Hr.subVectors(e.a,Ho),Wr.subVectors(e.b,Ho),qr.subVectors(e.c,Ho),As.subVectors(Wr,Hr),Es.subVectors(qr,Wr),Js.subVectors(Hr,qr);let t=[0,-As.z,As.y,0,-Es.z,Es.y,0,-Js.z,Js.y,As.z,0,-As.x,Es.z,0,-Es.x,Js.z,0,-Js.x,-As.y,As.x,0,-Es.y,Es.x,0,-Js.y,Js.x,0];return!Jh(t,Hr,Wr,qr,al)||(t=[1,0,0,0,1,0,0,0,1],!Jh(t,Hr,Wr,qr,al))?!1:(ll.crossVectors(As,Es),t=[ll.x,ll.y,ll.z],Jh(t,Hr,Wr,qr,al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rs=[new V,new V,new V,new V,new V,new V,new V,new V],hi=new V,ol=new dn,Hr=new V,Wr=new V,qr=new V,As=new V,Es=new V,Js=new V,Ho=new V,al=new V,ll=new V,Qs=new V;function Jh(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Qs.fromArray(r,s);let a=i.x*Math.abs(Qs.x)+i.y*Math.abs(Qs.y)+i.z*Math.abs(Qs.z),c=e.dot(Qs),l=t.dot(Qs),h=n.dot(Qs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var on=new V,cl=new lt,H0=0,Xt=class extends Di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXY(t,cl.x,cl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),i=Nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),i=Nt(i,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ol&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var na=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ia=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},W0=new dn,Wo=new V,Qh=new V,Vn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):W0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wo.subVectors(e,this.center);let t=Wo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Wo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wo.copy(e.center).add(Qh)),this.expandByPoint(Wo.copy(e.center).sub(Qh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},q0=0,ti=new et,eu=new qt,Xr=new V,Zn=new dn,qo=new dn,yn=new V,tn=class r extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(m0(e)?ia:na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ht().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return eu.lookAt(e),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(Zn.min,qo.min),Zn.expandByPoint(yn),yn.addVectors(Zn.max,qo.max),Zn.expandByPoint(yn)):(Zn.expandByPoint(qo.min),Zn.expandByPoint(qo.max))}Zn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)yn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(yn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)yn.fromBufferAttribute(a,l),c&&(Xr.fromBufferAttribute(e,l),yn.add(Xr)),i=Math.max(i,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let _=0;_<n.count;_++)a[_]=new V,c[_]=new V;let l=new V,h=new V,d=new V,u=new lt,f=new lt,g=new lt,v=new V,p=new V;function x(_,S,R){l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,R),u.fromBufferAttribute(s,_),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,R),h.sub(l),d.sub(l),f.sub(u),g.sub(u);let E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(E),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(E),a[_].add(v),a[S].add(v),a[R].add(v),c[_].add(p),c[S].add(p),c[R].add(p))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let _=0,S=m.length;_<S;++_){let R=m[_],E=R.start,N=R.count;for(let F=E,O=E+N;F<O;F+=3)x(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new V,b=new V,T=new V,w=new V;function I(_){T.fromBufferAttribute(i,_),w.copy(T);let S=a[_];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),b.crossVectors(w,S);let E=b.dot(c[_])<0?-1:1;o.setXYZW(_,y.x,y.y,y.z,E)}for(let _=0,S=m.length;_<S;++_){let R=m[_],E=R.start,N=R.count;for(let F=E,O=E+N;F<O;F+=3)I(e.getX(F+0)),I(e.getX(F+1)),I(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new V,s=new V,o=new V,a=new V,c=new V,l=new V,h=new V,d=new V;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let x=0;x<h;x++)u[g++]=l[f++]}return new Xt(u,h,d)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},oo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ol,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new V,ao=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),i=Nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),i=Nt(i,this.array),s=Nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},X0=0,Un=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=ir,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Pl,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Il&&(n.blendSrc=this.blendSrc),this.blendDst!==Pl&&(n.blendDst=this.blendDst),this.blendEquation!==Ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var os=new V,tu=new V,hl=new V,Cs=new V,nu=new V,ul=new V,iu=new V,Ns=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){tu.copy(e).add(t).multiplyScalar(.5),hl.copy(t).sub(e).normalize(),Cs.copy(this.origin).sub(tu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(hl),a=Cs.dot(this.direction),c=-Cs.dot(hl),l=Cs.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=s*h,d>=0)if(u>=-g)if(u<=g){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(tu).addScaledVector(hl,u),f}intersectSphere(e,t){os.subVectors(e.center,this.origin);let n=os.dot(this.direction),i=os.dot(os)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,i,s){nu.subVectors(t,e),ul.subVectors(n,e),iu.crossVectors(nu,ul);let o=this.direction.dot(iu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cs.subVectors(this.origin,e);let c=a*this.direction.dot(ul.crossVectors(Cs,ul));if(c<0)return null;let l=a*this.direction.dot(nu.cross(Cs));if(l<0||c+l>o)return null;let h=-a*Cs.dot(iu);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qf=new et,er=new Ns,dl=new Vn,ep=new V,fl=new V,pl=new V,ml=new V,su=new V,gl=new V,tp=new V,xl=new V,rt=class extends qt{constructor(e=new tn,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){gl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],d=s[c];h!==0&&(su.fromBufferAttribute(d,e),o?gl.addScaledVector(su,h):gl.addScaledVector(su.sub(t),h))}t.add(gl)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),er.copy(e.ray).recast(e.near),!(dl.containsPoint(er.origin)===!1&&(er.intersectSphere(dl,ep)===null||er.origin.distanceToSquared(ep)>(e.far-e.near)**2))&&(Qf.copy(s).invert(),er.copy(e.ray).applyMatrix4(Qf),!(n.boundingBox!==null&&er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,er)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let p=u[g],x=o[p.materialIndex],m=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=m,T=y;b<T;b+=3){let w=a.getX(b),I=a.getX(b+1),_=a.getX(b+2);i=vl(this,x,e,n,l,h,d,w,I,_),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,x=v;p<x;p+=3){let m=a.getX(p),y=a.getX(p+1),b=a.getX(p+2);i=vl(this,o,e,n,l,h,d,m,y,b),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let p=u[g],x=o[p.materialIndex],m=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=m,T=y;b<T;b+=3){let w=b,I=b+1,_=b+2;i=vl(this,x,e,n,l,h,d,w,I,_),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,x=v;p<x;p+=3){let m=p,y=p+1,b=p+2;i=vl(this,o,e,n,l,h,d,m,y,b),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Y0(r,e,t,n,i,s,o,a){let c;if(e.side===On?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===pi,a),c===null)return null;xl.copy(a),xl.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(xl);return l<t.near||l>t.far?null:{distance:l,point:xl.clone(),object:r}}function vl(r,e,t,n,i,s,o,a,c,l){r.getVertexPosition(a,fl),r.getVertexPosition(c,pl),r.getVertexPosition(l,ml);let h=Y0(r,e,t,n,fl,pl,ml,tp);if(h){let d=new V;Is.getBarycoord(tp,fl,pl,ml,d),i&&(h.uv=Is.getInterpolatedAttribute(i,a,c,l,d,new lt)),s&&(h.uv1=Is.getInterpolatedAttribute(s,a,c,l,d,new lt)),o&&(h.normal=Is.getInterpolatedAttribute(o,a,c,l,d,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new V,materialIndex:0};Is.getNormal(fl,pl,ml,u.normal),h.face=u,h.barycoord=d}return h}var Xo=new Ft,np=new Ft,ip=new Ft,j0=new Ft,sp=new et,yl=new V,ru=new Vn,rp=new et,ou=new Ns,sa=class extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uu,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yl),this.boundingBox.expandByPoint(yl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yl),this.boundingSphere.expandByPoint(yl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ru.copy(this.boundingSphere),ru.applyMatrix4(i),e.ray.intersectsSphere(ru)!==!1&&(rp.copy(i).invert(),ou.copy(e.ray).applyMatrix4(rp),!(this.boundingBox!==null&&ou.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ou)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ft,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yp?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;np.fromBufferAttribute(i.attributes.skinIndex,e),ip.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Xo.copy(t),t.set(0,0,0,0)):(Xo.set(...t,1),t.set(0,0,0)),Xo.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=ip.getComponent(s);if(o!==0){let a=np.getComponent(s);sp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(j0.copy(Xo).applyMatrix4(sp),o)}}return t.isVector4&&(t.w=Xo.w),t.applyMatrix4(this.bindMatrixInverse)}},lo=class extends qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},co=class extends un{constructor(e=null,t=1,n=1,i,s,o,a,c,l=Qt,h=Qt,d,u){super(null,o,a,c,l,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},op=new et,Z0=new et,ra=class r{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Z0;op.multiplyMatrices(a,t[s]),op.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new co(t,e,e,$n,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&($e("Skeleton: No bone found with UUID:",s),o=new lo),this.bones.push(o),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Fs=class extends Xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yr=new et,ap=new et,_l=[],lp=new dn,K0=new et,Yo=new rt,jo=new Vn,Ui=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,K0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yr),lp.copy(e.boundingBox).applyMatrix4(Yr),this.boundingBox.union(lp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yr),jo.copy(e.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Yo.geometry=this.geometry,Yo.material=this.material,Yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(n),e.ray.intersectsSphere(jo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Yr),ap.multiplyMatrices(n,Yr),Yo.matrixWorld=ap,Yo.raycast(e,_l);for(let o=0,a=_l.length;o<a;o++){let c=_l[o];c.instanceId=s,c.object=this,t.push(c)}_l.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new co(new Float32Array(i*this.count),i,this.count,dc,Kn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;return s[c]=a,s.set(n,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},au=new V,$0=new V,J0=new ht,Li=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=au.subVectors(n,t).cross($0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(au),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||J0.getNormalMatrix(e),i=this.coplanarPoint(au).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},tr=new Vn,Q0=new lt(.5,.5),bl=new V,ho=class{constructor(e=new Li,t=new Li,n=new Li,i=new Li,s=new Li,o=new Li){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],d=s[5],u=s[6],f=s[7],g=s[8],v=s[9],p=s[10],x=s[11],m=s[12],y=s[13],b=s[14],T=s[15];if(i[0].setComponents(l-o,f-h,x-g,T-m).normalize(),i[1].setComponents(l+o,f+h,x+g,T+m).normalize(),i[2].setComponents(l+a,f+d,x+v,T+y).normalize(),i[3].setComponents(l-a,f-d,x-v,T-y).normalize(),n)i[4].setComponents(c,u,p,b).normalize(),i[5].setComponents(l-c,f-u,x-p,T-b).normalize();else if(i[4].setComponents(l-c,f-u,x-p,T-b).normalize(),t===di)i[5].setComponents(l+c,f+u,x+p,T+b).normalize();else if(t===eo)i[5].setComponents(c,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){tr.center.set(0,0,0);let t=Q0.distanceTo(e.center);return tr.radius=.7071067811865476+t,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(bl.x=i.normal.x>0?e.max.x:e.min.x,bl.y=i.normal.y>0?e.max.y:e.min.y,bl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(bl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var uo=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hl=new V,Wl=new V,cp=new et,Zo=new Ns,Ml=new Vn,lu=new V,hp=new V,lr=class extends qt{constructor(e=new tn,t=new uo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Hl.fromBufferAttribute(t,i-1),Wl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Hl.distanceTo(Wl);e.setAttribute("lineDistance",new Ct(n,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(i),Ml.radius+=s,e.ray.intersectsSphere(Ml)===!1)return;cp.copy(i).invert(),Zo.copy(e.ray).applyMatrix4(cp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,p=g-1;v<p;v+=l){let x=h.getX(v),m=h.getX(v+1),y=Sl(this,e,Zo,c,x,m,v);y&&t.push(y)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(f),x=Sl(this,e,Zo,c,v,p,g-1);x&&t.push(x)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,p=g-1;v<p;v+=l){let x=Sl(this,e,Zo,c,v,v+1,v);x&&t.push(x)}if(this.isLineLoop){let v=Sl(this,e,Zo,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Sl(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(Hl.fromBufferAttribute(a,i),Wl.fromBufferAttribute(a,s),t.distanceSqToSegment(Hl,Wl,lu,hp)>n)return;lu.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(lu);if(!(l<e.near||l>e.far))return{distance:l,point:hp.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var up=new V,dp=new V,oa=class extends lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)up.fromBufferAttribute(t,i),dp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+up.distanceTo(dp);e.setAttribute("lineDistance",new Ct(n,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},aa=class extends lr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},fo=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fp=new et,xu=new Ns,wl=new Vn,Tl=new V,la=class extends qt{constructor(e=new tn,t=new fo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(i),wl.radius+=s,e.ray.intersectsSphere(wl)===!1)return;fp.copy(i).invert(),xu.copy(e.ray).applyMatrix4(fp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=u,v=f;g<v;g++){let p=l.getX(g);Tl.fromBufferAttribute(d,p),pp(Tl,p,c,i,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,v=f;g<v;g++)Tl.fromBufferAttribute(d,g),pp(Tl,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function pp(r,e,t,n,i,s,o){let a=xu.distanceSqToPoint(r);if(a<t){let c=new V;xu.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ca=class extends un{constructor(e=[],t=Ds,n,i,s,o,a,c,l,h){super(e,t,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mi=class extends un{constructor(e,t,n,i,s,o,a,c,l){super(e,t,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cs=class extends un{constructor(e,t,n=vi,i,s,o,a=Qt,c=Qt,l,h=Fi,d=1){if(h!==Fi&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ql=class extends cs{constructor(e,t=vi,n=Ds,i,s,o=Qt,a=Qt,c,l=Fi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$t=class r extends tn{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(d,2));function g(v,p,x,m,y,b,T,w,I,_,S){let R=b/I,E=T/_,N=b/2,F=T/2,O=w/2,L=I+1,D=_+1,k=0,X=0,$=new V;for(let se=0;se<D;se++){let ae=se*E-F;for(let te=0;te<L;te++){let Le=te*R-N;$[v]=Le*m,$[p]=ae*y,$[x]=O,l.push($.x,$.y,$.z),$[v]=0,$[p]=0,$[x]=w>0?1:-1,h.push($.x,$.y,$.z),d.push(te/I),d.push(1-se/_),k+=1}}for(let se=0;se<_;se++)for(let ae=0;ae<I;ae++){let te=u+ae+L*se,Le=u+ae+L*(se+1),Y=u+(ae+1)+L*(se+1),re=u+(ae+1)+L*se;c.push(te,Le,re),c.push(Le,Y,re),X+=6}a.addGroup(f,X,S),f+=X,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hs=class r extends tn{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],f=[],g=0,v=[],p=n/2,x=0;m(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ct(d,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(f,2));function m(){let b=new V,T=new V,w=0,I=(t-e)/n;for(let _=0;_<=s;_++){let S=[],R=_/s,E=R*(t-e)+e;for(let N=0;N<=i;N++){let F=N/i,O=F*c+a,L=Math.sin(O),D=Math.cos(O);T.x=E*L,T.y=-R*n+p,T.z=E*D,d.push(T.x,T.y,T.z),b.set(L,I,D).normalize(),u.push(b.x,b.y,b.z),f.push(F,1-R),S.push(g++)}v.push(S)}for(let _=0;_<i;_++)for(let S=0;S<s;S++){let R=v[S][_],E=v[S+1][_],N=v[S+1][_+1],F=v[S][_+1];(e>0||S!==0)&&(h.push(R,E,F),w+=3),(t>0||S!==s-1)&&(h.push(E,N,F),w+=3)}l.addGroup(x,w,0),x+=w}function y(b){let T=g,w=new lt,I=new V,_=0,S=b===!0?e:t,R=b===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),g++;let E=g;for(let N=0;N<=i;N++){let O=N/i*c+a,L=Math.cos(O),D=Math.sin(O);I.x=S*D,I.y=p*R,I.z=S*L,d.push(I.x,I.y,I.z),u.push(0,R,0),w.x=L*.5+.5,w.y=D*.5*R+.5,f.push(w.x,w.y),g++}for(let N=0;N<i;N++){let F=T+N,O=E+N;b===!0?h.push(O,O+1,F):h.push(O+1,O,F),_+=3}l.addGroup(x,_,b===!0?1:2),x+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},us=class r extends hs{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xl=class r extends tn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Ct(s,3)),this.setAttribute("normal",new Ct(s.slice(),3)),this.setAttribute("uv",new Ct(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(m){let y=new V,b=new V,T=new V;for(let w=0;w<t.length;w+=3)f(t[w+0],y),f(t[w+1],b),f(t[w+2],T),c(y,b,T,m)}function c(m,y,b,T){let w=T+1,I=[];for(let _=0;_<=w;_++){I[_]=[];let S=m.clone().lerp(b,_/w),R=y.clone().lerp(b,_/w),E=w-_;for(let N=0;N<=E;N++)N===0&&_===w?I[_][N]=S:I[_][N]=S.clone().lerp(R,N/E)}for(let _=0;_<w;_++)for(let S=0;S<2*(w-_)-1;S++){let R=Math.floor(S/2);S%2===0?(u(I[_][R+1]),u(I[_+1][R]),u(I[_][R])):(u(I[_][R+1]),u(I[_+1][R+1]),u(I[_+1][R]))}}function l(m){let y=new V;for(let b=0;b<s.length;b+=3)y.x=s[b+0],y.y=s[b+1],y.z=s[b+2],y.normalize().multiplyScalar(m),s[b+0]=y.x,s[b+1]=y.y,s[b+2]=y.z}function h(){let m=new V;for(let y=0;y<s.length;y+=3){m.x=s[y+0],m.y=s[y+1],m.z=s[y+2];let b=p(m)/2/Math.PI+.5,T=x(m)/Math.PI+.5;o.push(b,1-T)}g(),d()}function d(){for(let m=0;m<o.length;m+=6){let y=o[m+0],b=o[m+2],T=o[m+4],w=Math.max(y,b,T),I=Math.min(y,b,T);w>.9&&I<.1&&(y<.2&&(o[m+0]+=1),b<.2&&(o[m+2]+=1),T<.2&&(o[m+4]+=1))}}function u(m){s.push(m.x,m.y,m.z)}function f(m,y){let b=m*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let m=new V,y=new V,b=new V,T=new V,w=new lt,I=new lt,_=new lt;for(let S=0,R=0;S<s.length;S+=9,R+=6){m.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),b.set(s[S+6],s[S+7],s[S+8]),w.set(o[R+0],o[R+1]),I.set(o[R+2],o[R+3]),_.set(o[R+4],o[R+5]),T.copy(m).add(y).add(b).divideScalar(3);let E=p(T);v(w,R+0,m,E),v(I,R+2,y,E),v(_,R+4,b,E)}}function v(m,y,b,T){T<0&&m.x===1&&(o[y]=m.x-1),b.x===0&&b.z===0&&(o[y]=T/2/Math.PI+.5)}function p(m){return Math.atan2(m.z,-m.x)}function x(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}};var ua=class r extends Xl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var Mn=class r extends tn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=e/a,u=t/c,f=[],g=[],v=[],p=[];for(let x=0;x<h;x++){let m=x*u-o;for(let y=0;y<l;y++){let b=y*d-s;g.push(b,-m,0),v.push(0,0,1),p.push(y/a),p.push(1-x/c)}}for(let x=0;x<c;x++)for(let m=0;m<a;m++){let y=m+l*x,b=m+l*(x+1),T=m+1+l*(x+1),w=m+1+l*x;f.push(y,b,w),f.push(b,T,w)}this.setIndex(f),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};function xr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(mp(i))i.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(mp(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function In(r){let e={};for(let t=0;t<r.length;t++){let n=xr(r[t]);for(let i in n)e[i]=n[i]}return e}function mp(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function ex(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function qu(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var lm={clone:xr,merge:In},tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tx,this.fragmentShader=nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=ex(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Yl=class extends fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kt=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gn=class extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var da=class extends Un{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=rc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jl=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zl=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Al(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ix(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function gp(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)i[o++]=r[a+c]}return i}function cm(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var Oi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kl=class extends Oi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case pu:s=e,a=2*t-n;break;case mu:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pu:o=e,c=2*n-t;break;case mu:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,p=v*g,x=-u*p+2*u*v-u*g,m=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*g+1,y=(-1-f)*p+(1.5+f)*v+.5*g,b=f*p-f*v;for(let T=0;T!==a;++T)s[T]=x*o[h+T]+m*o[l+T]+y*o[c+T]+b*o[d+T];return s}},$l=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*d+o[c+u]*h;return s}},Jl=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ql=class extends Oi{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.settings||this.DefaultSettings_,d=h.inTangents,u=h.outTangents;if(!d||!u){let v=(n-t)/(i-t),p=1-v;for(let x=0;x!==a;++x)s[x]=o[l+x]*p+o[c+x]*v;return s}let f=a*2,g=e-1;for(let v=0;v!==a;++v){let p=o[l+v],x=o[c+v],m=g*f+v*2,y=u[m],b=u[m+1],T=e*f+v*2,w=d[T],I=d[T+1],_=(n-t)/(i-t),S,R,E,N,F;for(let O=0;O<8;O++){S=_*_,R=S*_,E=1-_,N=E*E,F=N*E;let D=F*t+3*N*_*y+3*E*S*w+R*i-n;if(Math.abs(D)<1e-10)break;let k=3*N*(y-t)+6*E*_*(w-y)+3*S*(i-w);if(Math.abs(k)<1e-10)break;_=_-D/k,_=Math.max(0,Math.min(1,_))}s[v]=F*p+3*N*_*b+3*E*S*I+R*x}return s}},Hn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Al(t,this.TimeBufferType),this.values=Al(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Al(e.times,Array),values:Al(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ql(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case rr:t=this.InterpolantFactoryMethodDiscrete;break;case or:t=this.InterpolantFactoryMethodLinear;break;case Rl:t=this.InterpolantFactoryMethodSmooth;break;case du:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return or;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return du}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){nt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){nt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&g0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Rl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[u+g]||v!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=or;var ds=class extends Hn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=rr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}};fa.prototype.ValueTypeName="color";var zi=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}};zi.prototype.ValueTypeName="number";var ec=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)bn.slerpFlat(s,0,o,l-a,o,l,c);return s}},ki=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}};ki.prototype.ValueTypeName="quaternion";ki.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Hn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=rr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Hn{constructor(e,t,n,i){super(e,t,n,i)}};Vi.prototype.ValueTypeName="vector";var pa=class{constructor(e="",t=-1,n=[],i=jp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(rx(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(Hn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let h=ix(c);c=gp(c,1,h),l=gp(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new zi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(s);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if($e("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return nt("AnimationClip: No animation in JSONLoader data."),null;let n=function(d,u,f,g,v){if(f.length!==0){let p=[],x=[];cm(f,p,x,g),p.length!==0&&v.push(new d(u,p,x))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let d=0;d<l.length;d++){let u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let f={},g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let v=0;v<u[g].morphTargets.length;v++)f[u[g].morphTargets[v]]=-1;for(let v in f){let p=[],x=[];for(let m=0;m!==u[g].morphTargets.length;++m){let y=u[g];p.push(y.time),x.push(y.morphTarget===v?1:0)}i.push(new zi(".morphTargetInfluence["+v+"]",p,x))}c=f.length*o}else{let f=".bones["+t[d].name+"]";n(Vi,f+".position",u,"pos",i),n(ki,f+".quaternion",u,"rot",i),n(Vi,f+".scale",u,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function sx(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return zi;case"vector":case"vector2":case"vector3":case"vector4":return Vi;case"color":return fa;case"quaternion":return ki;case"bool":case"boolean":return ds;case"string":return fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function rx(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=sx(r.type);if(r.times===void 0){let t=[],n=[];cm(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Ni={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(xp(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!xp(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function xp(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var tc=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hm=new tc,Gi=class{constructor(e){this.manager=e!==void 0?e:hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var as={},vu=class extends Error{constructor(e,t){super(e),this.response=t}},po=class extends Gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ni.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(as[e]!==void 0){as[e].push({onLoad:t,onProgress:n,onError:i});return}as[e]=[],as[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&$e("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=as[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0,v=0,p=new ReadableStream({start(x){m();function m(){d.read().then(({done:y,value:b})=>{if(y)x.close();else{v+=b.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let w=0,I=h.length;w<I;w++){let _=h[w];_.onProgress&&_.onProgress(T)}x.enqueue(b),m()}},y=>{x.error(y)})}}});return new Response(p)}else throw new vu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Ni.add(`file:${e}`,l);let h=as[e];delete as[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=as[e];if(h===void 0)throw this.manager.itemError(e),l;delete as[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var jr=new WeakMap,nc=class extends Gi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ni.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=jr.get(o);d===void 0&&(d=[],jr.set(o,d)),d.push({onLoad:t,onError:i})}return o}let a=to("img");function c(){h(),t&&t(this);let d=jr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}jr.delete(this),s.manager.itemEnd(e)}function l(d){h(),i&&i(d),Ni.remove(`image:${e}`);let u=jr.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}jr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ni.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var ma=class extends Gi{constructor(e){super(e)}load(e,t,n,i){let s=new un,o=new nc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},cr=class extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ga=class extends cr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},cu=new et,vp=new V,yp=new V,xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ho,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;vp.setFromMatrixPosition(e.matrixWorld),t.position.copy(vp),yp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yp),t.updateMatrixWorld(),cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cu,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===eo||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},El=new V,Cl=new bn,Pi=new V,va=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(El,Cl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Cl,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(El,Cl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Cl,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Rs=new V,_p=new lt,bp=new lt,_n=class extends va{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,_p,bp),t.subVectors(bp,_p)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ko*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yu=class extends xa{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ar*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},hr=class extends cr{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new yu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_u=class extends xa{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},ur=class extends cr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new _u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ii=class extends va{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bu=class extends xa{constructor(){super(new ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new bu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ps=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var hu=new WeakMap,ya=class extends Gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&$e("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&$e("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ni.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{hu.has(o)===!0?(i&&i(hu.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){Ni.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e)}).catch(function(l){i&&i(l),hu.set(c,l),Ni.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ni.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Zr=-90,Kr=1,ic=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _n(Zr,Kr,e,t);i.layers=this.layers,this.add(i);let s=new _n(Zr,Kr,e,t);s.layers=this.layers,this.add(s);let o=new _n(Zr,Kr,e,t);o.layers=this.layers,this.add(o);let a=new _n(Zr,Kr,e,t);a.layers=this.layers,this.add(a);let c=new _n(Zr,Kr,e,t);c.layers=this.layers,this.add(c);let l=new _n(Zr,Kr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},sc=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Xu="\\[\\]\\.:\\/",ox=new RegExp("["+Xu+"]","g"),Yu="[^"+Xu+"]",ax="[^"+Xu.replace("\\.","")+"]",lx=/((?:WC+[\/:])*)/.source.replace("WC",Yu),cx=/(WCOD+)?/.source.replace("WCOD",ax),hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),dx=new RegExp("^"+lx+cx+hx+ux+"$"),fx=["material","materials","bones","map"],Mu=class{constructor(e,t,n){let i=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ox,"")}static parseTrackName(e){let t=dx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);fx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Mu;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fw=new Float32Array(1);var Mp=new et,_a=class{constructor(e,t,n=0,i=1/0){this.ray=new Ns(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new so,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mp),this}intersectObject(e,t=!0,n=[]){return Su(e,this,n,t),n.sort(Sp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Su(e[i],this,n,t);return n.sort(Sp),n}};function Sp(r,e){return r.distance-e.distance}function Su(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)Su(s[o],e,t,!0)}}var wu=class r{static{r.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};function ju(r,e,t,n){let i=px(n);switch(t){case zu:return r*e;case dc:return r*e/i.components*i.byteLength;case fc:return r*e/i.components*i.byteLength;case Us:return r*e*2/i.components*i.byteLength;case pc:return r*e*2/i.components*i.byteLength;case ku:return r*e*3/i.components*i.byteLength;case $n:return r*e*4/i.components*i.byteLength;case mc:return r*e*4/i.components*i.byteLength;case Sa:case wa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case xc:case yc:return Math.max(r,16)*Math.max(e,8)/4;case gc:case vc:return Math.max(r,8)*Math.max(e,8)/2;case _c:case bc:case Sc:case wc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Mc:case Ea:case Tc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Fc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case zc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case kc:case Vc:case Gc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Hc:case Wc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ca:case qc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function px(r){switch(r){case Wn:case Du:return{byteLength:1,components:1};case xo:case Bu:case Wi:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case vi:case cc:case Kn:return{byteLength:4,components:1};case Uu:case Ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function Nm(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function gx(r){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=r.createBuffer();r.bindBuffer(c,u),r.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(r.bindBuffer(l,a),d.length===0)r.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];r.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(r.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vx=`#ifdef USE_ALPHAHASH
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
#endif`,yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_x=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sx=`#ifdef USE_AOMAP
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
#endif`,wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tx=`#ifdef USE_BATCHING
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
#endif`,Ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ix=`#ifdef USE_IRIDESCENCE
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
#endif`,Px=`#ifdef USE_BUMPMAP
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kx=`#define PI 3.141592653589793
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
} // validated`,Vx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gx=`vec3 transformedNormal = objectNormal;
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
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sv=`#ifdef USE_GRADIENTMAP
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
}`,rv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cv=`#ifdef USE_ENVMAP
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
#endif`,hv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pv=`PhysicalMaterial material;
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
#endif`,mv=`uniform sampler2D dfgLUT;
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
}`,gv=`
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,vv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,_v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Av=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ev=`#if defined( USE_POINTS_UV )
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
#endif`,Cv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nv=`#ifdef USE_MORPHTARGETS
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
#endif`,Fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kv=`#ifdef USE_NORMALMAP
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
#endif`,Vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ny=`float getShadowMask() {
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
}`,iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uy=`#ifdef USE_TRANSMISSION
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
#endif`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vy=`uniform sampler2D t2D;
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`#ifdef ENVMAP_TYPE_CUBE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`#include <common>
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
}`,wy=`#if DEPTH_PACKING == 3200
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
}`,Ty=`#define DISTANCE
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
}`,Ay=`#define DISTANCE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`uniform float scale;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Py=`#include <common>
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Ny=`#define LAMBERT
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
}`,Fy=`#define LAMBERT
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
}`,Dy=`#define MATCAP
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
}`,By=`#define MATCAP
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
}`,Uy=`#define NORMAL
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
}`,Oy=`#define NORMAL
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
}`,zy=`#define PHONG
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
}`,ky=`#define PHONG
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
}`,Vy=`#define STANDARD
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
}`,Gy=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,Wy=`#define TOON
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
}`,qy=`uniform float size;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,Yy=`#include <common>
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
}`,jy=`uniform vec3 color;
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
}`,Zy=`uniform float rotation;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:xx,alphahash_pars_fragment:vx,alphamap_fragment:yx,alphamap_pars_fragment:_x,alphatest_fragment:bx,alphatest_pars_fragment:Mx,aomap_fragment:Sx,aomap_pars_fragment:wx,batching_pars_vertex:Tx,batching_vertex:Ax,begin_vertex:Ex,beginnormal_vertex:Cx,bsdfs:Rx,iridescence_fragment:Ix,bumpmap_pars_fragment:Px,clipping_planes_fragment:Lx,clipping_planes_pars_fragment:Nx,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Dx,color_fragment:Bx,color_pars_fragment:Ux,color_pars_vertex:Ox,color_vertex:zx,common:kx,cube_uv_reflection_fragment:Vx,defaultnormal_vertex:Gx,displacementmap_pars_vertex:Hx,displacementmap_vertex:Wx,emissivemap_fragment:qx,emissivemap_pars_fragment:Xx,colorspace_fragment:Yx,colorspace_pars_fragment:jx,envmap_fragment:Zx,envmap_common_pars_fragment:Kx,envmap_pars_fragment:$x,envmap_pars_vertex:Jx,envmap_physical_pars_fragment:cv,envmap_vertex:Qx,fog_vertex:ev,fog_pars_vertex:tv,fog_fragment:nv,fog_pars_fragment:iv,gradientmap_pars_fragment:sv,lightmap_pars_fragment:rv,lights_lambert_fragment:ov,lights_lambert_pars_fragment:av,lights_pars_begin:lv,lights_toon_fragment:hv,lights_toon_pars_fragment:uv,lights_phong_fragment:dv,lights_phong_pars_fragment:fv,lights_physical_fragment:pv,lights_physical_pars_fragment:mv,lights_fragment_begin:gv,lights_fragment_maps:xv,lights_fragment_end:vv,lightprobes_pars_fragment:yv,logdepthbuf_fragment:_v,logdepthbuf_pars_fragment:bv,logdepthbuf_pars_vertex:Mv,logdepthbuf_vertex:Sv,map_fragment:wv,map_pars_fragment:Tv,map_particle_fragment:Av,map_particle_pars_fragment:Ev,metalnessmap_fragment:Cv,metalnessmap_pars_fragment:Rv,morphinstance_vertex:Iv,morphcolor_vertex:Pv,morphnormal_vertex:Lv,morphtarget_pars_vertex:Nv,morphtarget_vertex:Fv,normal_fragment_begin:Dv,normal_fragment_maps:Bv,normal_pars_fragment:Uv,normal_pars_vertex:Ov,normal_vertex:zv,normalmap_pars_fragment:kv,clearcoat_normal_fragment_begin:Vv,clearcoat_normal_fragment_maps:Gv,clearcoat_pars_fragment:Hv,iridescence_pars_fragment:Wv,opaque_fragment:qv,packing:Xv,premultiplied_alpha_fragment:Yv,project_vertex:jv,dithering_fragment:Zv,dithering_pars_fragment:Kv,roughnessmap_fragment:$v,roughnessmap_pars_fragment:Jv,shadowmap_pars_fragment:Qv,shadowmap_pars_vertex:ey,shadowmap_vertex:ty,shadowmask_pars_fragment:ny,skinbase_vertex:iy,skinning_pars_vertex:sy,skinning_vertex:ry,skinnormal_vertex:oy,specularmap_fragment:ay,specularmap_pars_fragment:ly,tonemapping_fragment:cy,tonemapping_pars_fragment:hy,transmission_fragment:uy,transmission_pars_fragment:dy,uv_pars_fragment:fy,uv_pars_vertex:py,uv_vertex:my,worldpos_vertex:gy,background_vert:xy,background_frag:vy,backgroundCube_vert:yy,backgroundCube_frag:_y,cube_vert:by,cube_frag:My,depth_vert:Sy,depth_frag:wy,distance_vert:Ty,distance_frag:Ay,equirect_vert:Ey,equirect_frag:Cy,linedashed_vert:Ry,linedashed_frag:Iy,meshbasic_vert:Py,meshbasic_frag:Ly,meshlambert_vert:Ny,meshlambert_frag:Fy,meshmatcap_vert:Dy,meshmatcap_frag:By,meshnormal_vert:Uy,meshnormal_frag:Oy,meshphong_vert:zy,meshphong_frag:ky,meshphysical_vert:Vy,meshphysical_frag:Gy,meshtoon_vert:Hy,meshtoon_frag:Wy,points_vert:qy,points_frag:Xy,shadow_vert:Yy,shadow_frag:jy,sprite_vert:Zy,sprite_frag:Ky},De={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Xi={basic:{uniforms:In([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:In([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:In([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:In([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:In([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new je(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:In([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:In([De.points,De.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:In([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:In([De.common,De.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:In([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:In([De.sprite,De.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:In([De.common,De.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:In([De.lights,De.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Xi.physical={uniforms:In([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var jc={r:0,b:0,g:0},$y=new et,Fm=new ht;Fm.set(-1,0,0,0,1,0,0,0,1);function Jy(r,e,t,n,i,s){let o=new je(0),a=i===!0?0:1,c,l,h=null,d=0,u=null;function f(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){let b=m.backgroundBlurriness>0;y=e.get(y,b)}return y}function g(m){let y=!1,b=f(m);b===null?p(o,a):b&&b.isColor&&(p(b,1),y=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(m,y){let b=f(y);b&&(b.isCubeTexture||b.mapping===Ma)?(l===void 0&&(l=new rt(new $t(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:xr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,w,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4($y.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Fm),l.material.toneMapped=xt.getTransfer(b.colorSpace)!==It,(h!==b||d!==b.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new rt(new Mn(2,2),new fn({name:"BackgroundMaterial",uniforms:xr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=xt.getTransfer(b.colorSpace)!==It,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function p(m,y){m.getRGB(jc,qu(r)),t.buffers.color.setClear(jc.r,jc.g,jc.b,y,s)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,y=1){o.set(m),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,p(o,a)},render:g,addToRenderList:v,dispose:x}}function Qy(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,o=!1;function a(E,N,F,O,L){let D=!1,k=d(E,O,F,N);s!==k&&(s=k,l(s.object)),D=f(E,O,F,L),D&&g(E,O,F,L),L!==null&&e.update(L,r.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,b(E,N,F,O),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return r.createVertexArray()}function l(E){return r.bindVertexArray(E)}function h(E){return r.deleteVertexArray(E)}function d(E,N,F,O){let L=O.wireframe===!0,D=n[N.id];D===void 0&&(D={},n[N.id]=D);let k=E.isInstancedMesh===!0?E.id:0,X=D[k];X===void 0&&(X={},D[k]=X);let $=X[F.id];$===void 0&&($={},X[F.id]=$);let se=$[L];return se===void 0&&(se=u(c()),$[L]=se),se}function u(E){let N=[],F=[],O=[];for(let L=0;L<t;L++)N[L]=0,F[L]=0,O[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:O,object:E,attributes:{},index:null}}function f(E,N,F,O){let L=s.attributes,D=N.attributes,k=0,X=F.getAttributes();for(let $ in X)if(X[$].location>=0){let ae=L[$],te=D[$];if(te===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(te=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(te=E.instanceColor)),ae===void 0||ae.attribute!==te||te&&ae.data!==te.data)return!0;k++}return s.attributesNum!==k||s.index!==O}function g(E,N,F,O){let L={},D=N.attributes,k=0,X=F.getAttributes();for(let $ in X)if(X[$].location>=0){let ae=D[$];ae===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(ae=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(ae=E.instanceColor));let te={};te.attribute=ae,ae&&ae.data&&(te.data=ae.data),L[$]=te,k++}s.attributes=L,s.attributesNum=k,s.index=O}function v(){let E=s.newAttributes;for(let N=0,F=E.length;N<F;N++)E[N]=0}function p(E){x(E,0)}function x(E,N){let F=s.newAttributes,O=s.enabledAttributes,L=s.attributeDivisors;F[E]=1,O[E]===0&&(r.enableVertexAttribArray(E),O[E]=1),L[E]!==N&&(r.vertexAttribDivisor(E,N),L[E]=N)}function m(){let E=s.newAttributes,N=s.enabledAttributes;for(let F=0,O=N.length;F<O;F++)N[F]!==E[F]&&(r.disableVertexAttribArray(F),N[F]=0)}function y(E,N,F,O,L,D,k){k===!0?r.vertexAttribIPointer(E,N,F,L,D):r.vertexAttribPointer(E,N,F,O,L,D)}function b(E,N,F,O){v();let L=O.attributes,D=F.getAttributes(),k=N.defaultAttributeValues;for(let X in D){let $=D[X];if($.location>=0){let se=L[X];if(se===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(se=E.instanceColor)),se!==void 0){let ae=se.normalized,te=se.itemSize,Le=e.get(se);if(Le===void 0)continue;let Y=Le.buffer,re=Le.type,B=Le.bytesPerElement,J=re===r.INT||re===r.UNSIGNED_INT||se.gpuType===cc;if(se.isInterleavedBufferAttribute){let Q=se.data,Me=Q.stride,Ie=se.offset;if(Q.isInstancedInterleavedBuffer){for(let Ue=0;Ue<$.locationSize;Ue++)x($.location+Ue,Q.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ue=0;Ue<$.locationSize;Ue++)p($.location+Ue);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let Ue=0;Ue<$.locationSize;Ue++)y($.location+Ue,te/$.locationSize,re,ae,Me*B,(Ie+te/$.locationSize*Ue)*B,J)}else{if(se.isInstancedBufferAttribute){for(let Q=0;Q<$.locationSize;Q++)x($.location+Q,se.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Q=0;Q<$.locationSize;Q++)p($.location+Q);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let Q=0;Q<$.locationSize;Q++)y($.location+Q,te/$.locationSize,re,ae,te*B,te/$.locationSize*Q*B,J)}}else if(k!==void 0){let ae=k[X];if(ae!==void 0)switch(ae.length){case 2:r.vertexAttrib2fv($.location,ae);break;case 3:r.vertexAttrib3fv($.location,ae);break;case 4:r.vertexAttrib4fv($.location,ae);break;default:r.vertexAttrib1fv($.location,ae)}}}}m()}function T(){S();for(let E in n){let N=n[E];for(let F in N){let O=N[F];for(let L in O){let D=O[L];for(let k in D)h(D[k].object),delete D[k];delete O[L]}}delete n[E]}}function w(E){if(n[E.id]===void 0)return;let N=n[E.id];for(let F in N){let O=N[F];for(let L in O){let D=O[L];for(let k in D)h(D[k].object),delete D[k];delete O[L]}}delete n[E.id]}function I(E){for(let N in n){let F=n[N];for(let O in F){let L=F[O];if(L[E.id]===void 0)continue;let D=L[E.id];for(let k in D)h(D[k].object),delete D[k];delete L[E.id]}}}function _(E){for(let N in n){let F=n[N],O=E.isInstancedMesh===!0?E.id:0,L=F[O];if(L!==void 0){for(let D in L){let k=L[D];for(let X in k)h(k[X].object),delete k[X];delete L[D]}delete F[O],Object.keys(F).length===0&&delete n[N]}}}function S(){R(),o=!0,s!==i&&(s=i,l(s.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:S,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:p,disableUnusedAttributes:m}}function e_(r,e,t){let n;function i(c){n=c}function s(c,l){r.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(r.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function t_(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(I){return!(I!==$n&&n.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let _=I===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Wn&&n.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Kn&&!_)}function c(I){if(I==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&($e("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),m=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),w=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:b,maxSamples:T,samples:w}}function n_(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Li,a=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,x=r.get(d);if(!i||g===null||g.length===0||s&&!p)s?h(null):l();else{let m=s?0:n,y=m*4,b=x.clippingState||null;c.value=b,b=h(g,u,y,f);for(let T=0;T!==y;++T)b[T]=t[T];x.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=m}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let x=f+v*4,m=u.matrixWorldInverse;a.getNormalMatrix(m),(p===null||p.length<x)&&(p=new Float32Array(x));for(let y=0,b=f;y!==v;++y,b+=4)o.copy(d[y]).applyMatrix4(m,a),o.normal.toArray(p,b),p[b+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Os=4,um=[.125,.215,.35,.446,.526,.582],vr=20,i_=256,Pa=new ii,dm=new je,Zu=null,Ku=0,$u=0,Ju=!1,s_=new V,Kc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=s_}=s;Zu=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),$u=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Zu,Ku,$u),this._renderer.xr.enabled=Ju,e.scissorTest=!1,_o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ds||e.mapping===mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zu=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),$u=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Wi,format:$n,colorSpace:Dn,depthBuffer:!1},i=fm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fm(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=r_(s)),this._blurMaterial=a_(s,e,t),this._ggxMaterial=o_(s,e,t)}return i}_compileMaterial(e){let t=new rt(new tn,e);this._renderer.compile(t,Pa)}_sceneToCubeUV(e,t,n,i,s){let c=new _n(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(dm),d.toneMapping=gi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new rt(new $t,new an({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,p=v.material,x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(dm),x=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):b===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));let T=this._cubeSize;_o(i,b*T,y>2?T:0,T,T),d.setRenderTarget(i),x&&d.render(v,c),d.render(e,c)}d.toneMapping=f,d.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ds||e.mapping===mr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=mm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pm());let s=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;_o(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Pa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-h*h),u=0+l*1.25,f=d*u,{_lodMax:g}=this,v=this._sizeLods[n],p=3*v*(n>g-Os?n-g+Os:0),x=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,_o(s,p,x,3*v,2*v),i.setRenderTarget(s),i.render(a,Pa),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=g-n,_o(e,p,x,3*v,2*v),i.setRenderTarget(e),i.render(a,Pa)}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&nt("blur direction must be either latitudinal or longitudinal!");let h=3,d=this._lodMeshes[i];d.material=l;let u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*vr-1),v=s/g,p=isFinite(s)?1+Math.floor(h*v):vr;p>vr&&$e(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${vr}`);let x=[],m=0;for(let I=0;I<vr;++I){let _=I/v,S=Math.exp(-_*_/2);x.push(S),I===0?m+=S:I<p&&(m+=2*S)}for(let I=0;I<x.length;I++)x[I]=x[I]/m;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=x,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;let b=this._sizeLods[i],T=3*b*(i>y-Os?i-y+Os:0),w=4*(this._cubeSize-b);_o(t,T,w,3*b,2*b),c.setRenderTarget(t),c.render(d,Pa)}};function r_(r){let e=[],t=[],n=[],i=r,s=r-Os+1+um.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>r-Os?c=um[o-r+Os-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,p=2,x=1,m=new Float32Array(v*g*f),y=new Float32Array(p*g*f),b=new Float32Array(x*g*f);for(let w=0;w<f;w++){let I=w%3*2/3-1,_=w>2?0:-1,S=[I,_,0,I+2/3,_,0,I+2/3,_+1,0,I,_,0,I+2/3,_+1,0,I,_+1,0];m.set(S,v*g*w),y.set(u,p*g*w);let R=[w,w,w,w,w,w];b.set(R,x*g*w)}let T=new tn;T.setAttribute("position",new Xt(m,v)),T.setAttribute("uv",new Xt(y,p)),T.setAttribute("faceIndex",new Xt(b,x)),n.push(new rt(T,null)),i>Os&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function fm(r,e,t){let n=new Bn(r,e,t);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _o(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function o_(r,e,t){return new fn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:i_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function a_(r,e,t){let n=new Float32Array(vr),i=new V(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function pm(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function mm(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Qc(){return`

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
	`}var $c=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ca(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $t(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:Hi});s.uniforms.tEquirect.value=t;let o=new rt(i,s),a=t.minFilter;return t.minFilter===xi&&(t.minFilter=en),new ic(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}};function l_(r){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===oc||f===ac)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new $c(g.height);return v.fromEquirectangularTexture(r,u),e.set(u,v),u.addEventListener("dispose",l),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u.mapping,g=f===oc||f===ac,v=f===Ds||f===mr;if(g||v){let p=t.get(u),x=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Kc(r)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let m=u.image;return g&&m&&m.height>0||v&&m&&c(m)?(n===null&&(n=new Kc(r)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===oc?u.mapping=Ds:f===ac&&(u.mapping=mr),u}function c(u){let f=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function c_(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&zl("WebGLRenderer: "+n+" extension not supported."),i}}}function h_(r,e,t,n){let i={},s=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];let f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let f in u)e.update(u[f],r.ARRAY_BUFFER)}function l(d){let u=[],f=d.index,g=d.attributes.position,v=0;if(g===void 0)return;if(f!==null){let m=f.array;v=f.version;for(let y=0,b=m.length;y<b;y+=3){let T=m[y+0],w=m[y+1],I=m[y+2];u.push(T,w,w,I,I,T)}}else{let m=g.array;v=g.version;for(let y=0,b=m.length/3-1;y<b;y+=3){let T=y+0,w=y+1,I=y+2;u.push(T,w,w,I,I,T)}}let p=new(g.count>=65535?ia:na)(u,1);p.version=v;let x=s.get(d);x&&e.remove(x),s.set(d,p)}function h(d){let u=s.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function u_(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,u){r.drawElements(n,u,s,d*o),t.update(u,n,1)}function l(d,u,f){f!==0&&(r.drawElementsInstanced(n,u,s,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,d,0,f);let v=0;for(let p=0;p<f;p++)v+=u[p];t.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function d_(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function f_(r,e,t){let n=new WeakMap,i=new Ft;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let S=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let b=a.attributes.position.count*y,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*T*4*d),I=new ea(w,b,T,d);I.type=Kn,I.needsUpdate=!0;let _=y*4;for(let R=0;R<d;R++){let E=p[R],N=x[R],F=m[R],O=b*T*4*R;for(let L=0;L<E.count;L++){let D=L*_;f===!0&&(i.fromBufferAttribute(E,L),w[O+D+0]=i.x,w[O+D+1]=i.y,w[O+D+2]=i.z,w[O+D+3]=0),g===!0&&(i.fromBufferAttribute(N,L),w[O+D+4]=i.x,w[O+D+5]=i.y,w[O+D+6]=i.z,w[O+D+7]=0),v===!0&&(i.fromBufferAttribute(F,L),w[O+D+8]=i.x,w[O+D+9]=i.y,w[O+D+10]=i.z,w[O+D+11]=F.itemSize===4?i.w:1)}}u={count:d,texture:I,size:new lt(b,T)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function p_(r,e,t,n,i){let s=new WeakMap;function o(l){let h=i.render.frame,d=l.geometry,u=e.get(l,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var m_={[Cu]:"LINEAR_TONE_MAPPING",[Ru]:"REINHARD_TONE_MAPPING",[Iu]:"CINEON_TONE_MAPPING",[ba]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Nu]:"NEUTRAL_TONE_MAPPING",[Pu]:"CUSTOM_TONE_MAPPING"};function g_(r,e,t,n,i){let s=new Bn(e,t,{type:r,depthBuffer:n,stencilBuffer:i,depthTexture:n?new cs(e,t):void 0}),o=new Bn(e,t,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),a=new tn;a.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Ct([0,2,0,0,2,0],2));let c=new Yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new rt(a,c),h=new ii(-1,1,1,-1,0,1),d=null,u=null,f=!1,g,v=null,p=[],x=!1;this.setSize=function(m,y){s.setSize(m,y),o.setSize(m,y);for(let b=0;b<p.length;b++){let T=p[b];T.setSize&&T.setSize(m,y)}},this.setEffects=function(m){p=m,x=p.length>0&&p[0].isRenderPass===!0;let y=s.width,b=s.height;for(let T=0;T<p.length;T++){let w=p[T];w.setSize&&w.setSize(y,b)}},this.begin=function(m,y){if(f||m.toneMapping===gi&&p.length===0)return!1;if(v=y,y!==null){let b=y.width,T=y.height;(s.width!==b||s.height!==T)&&this.setSize(b,T)}return x===!1&&m.setRenderTarget(s),g=m.toneMapping,m.toneMapping=gi,!0},this.hasRenderPass=function(){return x},this.end=function(m,y){m.toneMapping=g,f=!0;let b=s,T=o;for(let w=0;w<p.length;w++){let I=p[w];if(I.enabled!==!1&&(I.render(m,T,b,y),I.needsSwap!==!1)){let _=b;b=T,T=_}}if(d!==m.outputColorSpace||u!==m.toneMapping){d=m.outputColorSpace,u=m.toneMapping,c.defines={},xt.getTransfer(d)===It&&(c.defines.SRGB_TRANSFER="");let w=m_[u];w&&(c.defines[w]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=b.texture,m.setRenderTarget(v),m.render(l,h),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),o.dispose(),a.dispose(),c.dispose()}}var Dm=new un,td=new cs(1,1),Bm=new ea,Um=new Gl,Om=new ca,gm=[],xm=[],vm=new Float32Array(16),ym=new Float32Array(9),_m=new Float32Array(4);function Mo(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=gm[i];if(s===void 0&&(s=new Float32Array(i),gm[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function pn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function mn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function eh(r,e){let t=xm[e];t===void 0&&(t=new Int32Array(e),xm[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function x_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function v_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;r.uniform2fv(this.addr,e),mn(t,e)}}function y_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;r.uniform3fv(this.addr,e),mn(t,e)}}function __(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;r.uniform4fv(this.addr,e),mn(t,e)}}function b_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;_m.set(n),r.uniformMatrix2fv(this.addr,!1,_m),mn(t,n)}}function M_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;ym.set(n),r.uniformMatrix3fv(this.addr,!1,ym),mn(t,n)}}function S_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;vm.set(n),r.uniformMatrix4fv(this.addr,!1,vm),mn(t,n)}}function w_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function T_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;r.uniform2iv(this.addr,e),mn(t,e)}}function A_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;r.uniform3iv(this.addr,e),mn(t,e)}}function E_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;r.uniform4iv(this.addr,e),mn(t,e)}}function C_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function R_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;r.uniform2uiv(this.addr,e),mn(t,e)}}function I_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;r.uniform3uiv(this.addr,e),mn(t,e)}}function P_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;r.uniform4uiv(this.addr,e),mn(t,e)}}function L_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(td.compareFunction=t.isReversedDepthBuffer()?Yc:Xc,s=td):s=Dm,t.setTexture2D(e||s,i)}function N_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Um,i)}function F_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Om,i)}function D_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Bm,i)}function B_(r){switch(r){case 5126:return x_;case 35664:return v_;case 35665:return y_;case 35666:return __;case 35674:return b_;case 35675:return M_;case 35676:return S_;case 5124:case 35670:return w_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return E_;case 5125:return C_;case 36294:return R_;case 36295:return I_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return D_}}function U_(r,e){r.uniform1fv(this.addr,e)}function O_(r,e){let t=Mo(e,this.size,2);r.uniform2fv(this.addr,t)}function z_(r,e){let t=Mo(e,this.size,3);r.uniform3fv(this.addr,t)}function k_(r,e){let t=Mo(e,this.size,4);r.uniform4fv(this.addr,t)}function V_(r,e){let t=Mo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function G_(r,e){let t=Mo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function H_(r,e){let t=Mo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function W_(r,e){r.uniform1iv(this.addr,e)}function q_(r,e){r.uniform2iv(this.addr,e)}function X_(r,e){r.uniform3iv(this.addr,e)}function Y_(r,e){r.uniform4iv(this.addr,e)}function j_(r,e){r.uniform1uiv(this.addr,e)}function Z_(r,e){r.uniform2uiv(this.addr,e)}function K_(r,e){r.uniform3uiv(this.addr,e)}function $_(r,e){r.uniform4uiv(this.addr,e)}function J_(r,e,t){let n=this.cache,i=e.length,s=eh(t,i);pn(n,s)||(r.uniform1iv(this.addr,s),mn(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=td:o=Dm;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,s[a])}function Q_(r,e,t){let n=this.cache,i=e.length,s=eh(t,i);pn(n,s)||(r.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Um,s[o])}function eb(r,e,t){let n=this.cache,i=e.length,s=eh(t,i);pn(n,s)||(r.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Om,s[o])}function tb(r,e,t){let n=this.cache,i=e.length,s=eh(t,i);pn(n,s)||(r.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Bm,s[o])}function nb(r){switch(r){case 5126:return U_;case 35664:return O_;case 35665:return z_;case 35666:return k_;case 35674:return V_;case 35675:return G_;case 35676:return H_;case 5124:case 35670:return W_;case 35667:case 35671:return q_;case 35668:case 35672:return X_;case 35669:case 35673:return Y_;case 5125:return j_;case 36294:return Z_;case 36295:return K_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return eb;case 36289:case 36303:case 36311:case 36292:return tb}}var nd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=B_(t.type)}},id=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nb(t.type)}},sd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Qu=/(\w+)(\])?(\[|\.)?/g;function bm(r,e){r.seq.push(e),r.map[e.id]=e}function ib(r,e,t){let n=r.name,i=n.length;for(Qu.lastIndex=0;;){let s=Qu.exec(n),o=Qu.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){bm(t,l===void 0?new nd(a,r,e):new id(a,r,e));break}else{let d=t.map[a];d===void 0&&(d=new sd(a),bm(t,d)),t=d}}}var bo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);ib(a,c,this)}let i=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Mm(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var sb=37297,rb=0;function ob(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Sm=new ht;function ab(r){xt._getMatrix(Sm,xt.workingColorSpace,r);let e=`mat3( ${Sm.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(r)){case Jo:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function wm(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+ob(r.getShaderSource(e),a)}else return s}function lb(r,e){let t=ab(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var cb={[Cu]:"Linear",[Ru]:"Reinhard",[Iu]:"Cineon",[ba]:"ACESFilmic",[Lu]:"AgX",[Nu]:"Neutral",[Pu]:"Custom"};function hb(r,e){let t=cb[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zc=new V;function ub(){xt.getLuminanceCoefficients(Zc);let r=Zc.x.toFixed(4),e=Zc.y.toFixed(4),t=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function db(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function fb(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pb(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Na(r){return r!==""}function Tm(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Am(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function rd(r){return r.replace(mb,xb)}var gb=new Map;function xb(r,e){let t=gt[e];if(t===void 0){let n=gb.get(e);if(n!==void 0)t=gt[n],$e('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rd(t)}var vb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Em(r){return r.replace(vb,yb)}function yb(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Cm(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}var _b={[fr]:"SHADOWMAP_TYPE_PCF",[mo]:"SHADOWMAP_TYPE_VSM"};function bb(r){return _b[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mb={[Ds]:"ENVMAP_TYPE_CUBE",[mr]:"ENVMAP_TYPE_CUBE",[Ma]:"ENVMAP_TYPE_CUBE_UV"};function Sb(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":Mb[r.envMapMode]||"ENVMAP_TYPE_CUBE"}var wb={[mr]:"ENVMAP_MODE_REFRACTION"};function Tb(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":wb[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ab={[rc]:"ENVMAP_BLENDING_MULTIPLY",[qp]:"ENVMAP_BLENDING_MIX",[Xp]:"ENVMAP_BLENDING_ADD"};function Eb(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Ab[r.combine]||"ENVMAP_BLENDING_NONE"}function Cb(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Rb(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=bb(t),l=Sb(t),h=Tb(t),d=Eb(t),u=Cb(t),f=db(t),g=fb(s),v=i.createProgram(),p,x,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Na).join(`
`),p.length>0&&(p+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Na).join(`
`),x.length>0&&(x+=`
`)):(p=[Cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),x=[Cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?gt.tonemapping_pars_fragment:"",t.toneMapping!==gi?hb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,lb("linearToOutputTexel",t.outputColorSpace),ub(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),o=rd(o),o=Tm(o,t),o=Am(o,t),a=rd(a),a=Tm(a,t),a=Am(a,t),o=Em(o),a=Em(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,x=["#define varying in",t.glslVersion===Hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=m+p+o,b=m+x+a,T=Mm(i,i.VERTEX_SHADER,y),w=Mm(i,i.FRAGMENT_SHADER,b);i.attachShader(v,T),i.attachShader(v,w),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function I(E){if(r.debug.checkShaderErrors){let N=i.getProgramInfoLog(v)||"",F=i.getShaderInfoLog(T)||"",O=i.getShaderInfoLog(w)||"",L=N.trim(),D=F.trim(),k=O.trim(),X=!0,$=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(X=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,T,w);else{let se=wm(i,T,"vertex"),ae=wm(i,w,"fragment");nt("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+se+`
`+ae)}else L!==""?$e("WebGLProgram: Program Info Log:",L):(D===""||k==="")&&($=!1);$&&(E.diagnostics={runnable:X,programLog:L,vertexShader:{log:D,prefix:p},fragmentShader:{log:k,prefix:x}})}i.deleteShader(T),i.deleteShader(w),_=new bo(i,v),S=pb(i,v)}let _;this.getUniforms=function(){return _===void 0&&I(this),_};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(v,sb)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=w,this}var Ib=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ad(e),t.set(e,n)),n}},ad=class{constructor(e){this.id=Ib++,this.code=e,this.usedTimes=0}};function Pb(r){return r===Us||r===Ea||r===Ca}function Lb(r,e,t,n,i,s){let o=new so,a=new od,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function v(_,S,R,E,N,F){let O=E.fog,L=N.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||D,k),$=X&&X.mapping===Ma?X.image.height:null,se=f[_.type];_.precision!==null&&(u=n.getMaxPrecision(_.precision),u!==_.precision&&$e("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let ae=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,te=ae!==void 0?ae.length:0,Le=0;L.morphAttributes.position!==void 0&&(Le=1),L.morphAttributes.normal!==void 0&&(Le=2),L.morphAttributes.color!==void 0&&(Le=3);let Y,re,B,J;if(se){let Ge=Xi[se];Y=Ge.vertexShader,re=Ge.fragmentShader}else Y=_.vertexShader,re=_.fragmentShader,a.update(_),B=a.getVertexShaderID(_),J=a.getFragmentShaderID(_);let Q=r.getRenderTarget(),Me=r.state.buffers.depth.getReversed(),Ie=N.isInstancedMesh===!0,Ue=N.isBatchedMesh===!0,pe=!!_.map,ve=!!_.matcap,we=!!X,ze=!!_.aoMap,Ee=!!_.lightMap,oe=!!_.bumpMap,me=!!_.normalMap,We=!!_.displacementMap,U=!!_.emissiveMap,ee=!!_.metalnessMap,fe=!!_.roughnessMap,_e=_.anisotropy>0,ue=_.clearcoat>0,Ce=_.dispersion>0,P=_.iridescence>0,M=_.sheen>0,q=_.transmission>0,le=_e&&!!_.anisotropyMap,ge=ue&&!!_.clearcoatMap,be=ue&&!!_.clearcoatNormalMap,Te=ue&&!!_.clearcoatRoughnessMap,ie=P&&!!_.iridescenceMap,ce=P&&!!_.iridescenceThicknessMap,Pe=M&&!!_.sheenColorMap,ke=M&&!!_.sheenRoughnessMap,Ae=!!_.specularMap,de=!!_.specularColorMap,Qe=!!_.specularIntensityMap,it=q&&!!_.transmissionMap,ft=q&&!!_.thicknessMap,G=!!_.gradientMap,xe=!!_.alphaMap,ne=_.alphaTest>0,Ne=!!_.alphaHash,Se=!!_.extensions,he=gi;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(he=r.toneMapping);let qe={shaderID:se,shaderType:_.type,shaderName:_.name,vertexShader:Y,fragmentShader:re,defines:_.defines,customVertexShaderID:B,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:Ue,batchingColor:Ue&&N._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&N.instanceColor!==null,instancingMorph:Ie&&N.morphTexture!==null,outputColorSpace:Q===null?r.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:pe,matcap:ve,envMap:we,envMapMode:we&&X.mapping,envMapCubeUVHeight:$,aoMap:ze,lightMap:Ee,bumpMap:oe,normalMap:me,displacementMap:We,emissiveMap:U,normalMapObjectSpace:me&&_.normalMapType===Kp,normalMapTangentSpace:me&&_.normalMapType===Ia,packedNormalMap:me&&_.normalMapType===Ia&&Pb(_.normalMap.format),metalnessMap:ee,roughnessMap:fe,anisotropy:_e,anisotropyMap:le,clearcoat:ue,clearcoatMap:ge,clearcoatNormalMap:be,clearcoatRoughnessMap:Te,dispersion:Ce,iridescence:P,iridescenceMap:ie,iridescenceThicknessMap:ce,sheen:M,sheenColorMap:Pe,sheenRoughnessMap:ke,specularMap:Ae,specularColorMap:de,specularIntensityMap:Qe,transmission:q,transmissionMap:it,thicknessMap:ft,gradientMap:G,opaque:_.transparent===!1&&_.blending===ir&&_.alphaToCoverage===!1,alphaMap:xe,alphaTest:ne,alphaHash:Ne,combine:_.combine,mapUv:pe&&g(_.map.channel),aoMapUv:ze&&g(_.aoMap.channel),lightMapUv:Ee&&g(_.lightMap.channel),bumpMapUv:oe&&g(_.bumpMap.channel),normalMapUv:me&&g(_.normalMap.channel),displacementMapUv:We&&g(_.displacementMap.channel),emissiveMapUv:U&&g(_.emissiveMap.channel),metalnessMapUv:ee&&g(_.metalnessMap.channel),roughnessMapUv:fe&&g(_.roughnessMap.channel),anisotropyMapUv:le&&g(_.anisotropyMap.channel),clearcoatMapUv:ge&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:be&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ke&&g(_.sheenRoughnessMap.channel),specularMapUv:Ae&&g(_.specularMap.channel),specularColorMapUv:de&&g(_.specularColorMap.channel),specularIntensityMapUv:Qe&&g(_.specularIntensityMap.channel),transmissionMapUv:it&&g(_.transmissionMap.channel),thicknessMapUv:ft&&g(_.thicknessMap.channel),alphaMapUv:xe&&g(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(me||_e),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(pe||xe),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:N.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Le,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:he,decodeVideoTexture:pe&&_.map.isVideoTexture===!0&&xt.getTransfer(_.map.colorSpace)===It,decodeVideoTextureEmissive:U&&_.emissiveMap.isVideoTexture===!0&&xt.getTransfer(_.emissiveMap.colorSpace)===It,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===nn,flipSided:_.side===On,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Se&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&_.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function p(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(x(S,_),m(S,_),S.push(r.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function x(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),_.push(o.mask)}function y(_){let S=f[_.type],R;if(S){let E=Xi[S];R=lm.clone(E.uniforms)}else R=_.uniforms;return R}function b(_,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new Rb(r,S,_,i),l.push(R),h.set(S,R)),R}function T(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function I(){a.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:T,releaseShaderCache:w,programs:l,dispose:I}}function Nb(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Fb(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Rm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Im(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,v,p,x){let m=r[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:x},r[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=g,m.materialVariant=o(u),m.groupOrder=v,m.renderOrder=u.renderOrder,m.z=p,m.group=x),e++,m}function c(u,f,g,v,p,x){let m=a(u,f,g,v,p,x);g.transmission>0?n.push(m):g.transparent===!0?i.push(m):t.push(m)}function l(u,f,g,v,p,x){let m=a(u,f,g,v,p,x);g.transmission>0?n.unshift(m):g.transparent===!0?i.unshift(m):t.unshift(m)}function h(u,f){t.length>1&&t.sort(u||Fb),n.length>1&&n.sort(f||Rm),i.length>1&&i.sort(f||Rm)}function d(){for(let u=e,f=r.length;u<f;u++){let g=r[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:d,sort:h}}function Db(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new Im,r.set(n,[o])):i>=s.length?(o=new Im,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Bb(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new je};break;case"SpotLight":t={position:new V,direction:new V,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new V,halfWidth:new V,halfHeight:new V};break}return r[e.id]=t,t}}}function Ub(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Ob=0;function zb(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function kb(r){let e=new Bb,t=Ub(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let i=new V,s=new et,o=new et;function a(l){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,p=0,x=0,m=0,y=0,b=0,T=0,w=0,I=0;l.sort(zb);for(let S=0,R=l.length;S<R;S++){let E=l[S],N=E.color,F=E.intensity,O=E.distance,L=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Us?L=E.shadow.map.texture:L=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=N.r*F,d+=N.g*F,u+=N.b*F;else if(E.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(E.sh.coefficients[D],F);I++}else if(E.isDirectionalLight){let D=e.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,X=t.get(E);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=L,n.directionalShadowMatrix[f]=E.shadow.matrix,m++}n.directional[f]=D,f++}else if(E.isSpotLight){let D=e.get(E);D.position.setFromMatrixPosition(E.matrixWorld),D.color.copy(N).multiplyScalar(F),D.distance=O,D.coneCos=Math.cos(E.angle),D.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),D.decay=E.decay,n.spot[v]=D;let k=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,k.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[v]=k.matrix,E.castShadow){let X=t.get(E);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=L,b++}v++}else if(E.isRectAreaLight){let D=e.get(E);D.color.copy(N).multiplyScalar(F),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),n.rectArea[p]=D,p++}else if(E.isPointLight){let D=e.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),D.distance=E.distance,D.decay=E.decay,E.castShadow){let k=E.shadow,X=t.get(E);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,X.shadowCameraNear=k.camera.near,X.shadowCameraFar=k.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=E.shadow.matrix,y++}n.point[g]=D,g++}else if(E.isHemisphereLight){let D=e.get(E);D.skyColor.copy(E.color).multiplyScalar(F),D.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[x]=D,x++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let _=n.hash;(_.directionalLength!==f||_.pointLength!==g||_.spotLength!==v||_.rectAreaLength!==p||_.hemiLength!==x||_.numDirectionalShadows!==m||_.numPointShadows!==y||_.numSpotShadows!==b||_.numSpotMaps!==T||_.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=x,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=I,_.directionalLength=f,_.pointLength=g,_.spotLength=v,_.rectAreaLength=p,_.hemiLength=x,_.numDirectionalShadows=m,_.numPointShadows=y,_.numSpotShadows=b,_.numSpotMaps=T,_.numLightProbes=I,n.version=Ob++)}function c(l,h){let d=0,u=0,f=0,g=0,v=0,p=h.matrixWorldInverse;for(let x=0,m=l.length;x<m;x++){let y=l[x];if(y.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(p),d++}else if(y.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(p),f++}else if(y.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),u++}else if(y.isHemisphereLight){let b=n.hemi[v];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:n}}function Pm(r){let e=new kb(r),t=[],n=[],i=[];function s(u){d.camera=u,t.length=0,n.length=0,i.length=0}function o(u){t.push(u)}function a(u){n.push(u)}function c(u){i.push(u)}function l(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function Vb(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new Pm(r),e.set(i,[a])):s>=o.length?(a=new Pm(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hb=`uniform sampler2D shadow_pass;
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
}`,Wb=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],qb=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Lm=new et,La=new V,ed=new V;function Xb(r,e,t){let n=new ho,i=new lt,s=new lt,o=new Ft,a=new jl,c=new Zl,l={},h=t.maxTextureSize,d={[pi]:On,[On]:pi,[nn]:nn},u=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Gb,fragmentShader:Hb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new rt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let x=this.type;this.render=function(w,I,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Ap&&($e("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=fr);let S=r.getRenderTarget(),R=r.getActiveCubeFace(),E=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Hi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=x!==this.type;F&&I.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(L=>L.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,L=w.length;O<L;O++){let D=w[O],k=D.shadow;if(k===void 0){$e("WebGLShadowMap:",D,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let X=k.getFrameExtents();i.multiply(X),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/X.x),i.x=s.x*X.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/X.y),i.y=s.y*X.y,k.mapSize.y=s.y));let $=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=$,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===mo){if(D.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Bn(i.x,i.y,{format:Us,type:Wi,minFilter:en,magFilter:en,generateMipmaps:!1}),k.map.texture.name=D.name+".shadowMap",k.map.depthTexture=new cs(i.x,i.y,Kn),k.map.depthTexture.name=D.name+".shadowMapDepth",k.map.depthTexture.format=Fi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Qt,k.map.depthTexture.magFilter=Qt}else D.isPointLight?(k.map=new $c(i.x),k.map.depthTexture=new ql(i.x,vi)):(k.map=new Bn(i.x,i.y),k.map.depthTexture=new cs(i.x,i.y,vi)),k.map.depthTexture.name=D.name+".shadowMap",k.map.depthTexture.format=Fi,this.type===fr?(k.map.depthTexture.compareFunction=$?Yc:Xc,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Qt,k.map.depthTexture.magFilter=Qt);k.camera.updateProjectionMatrix()}let se=k.map.isWebGLCubeRenderTarget?6:1;for(let ae=0;ae<se;ae++){if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,ae),r.clear();else{ae===0&&(r.setRenderTarget(k.map),r.clear());let te=k.getViewport(ae);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),N.viewport(o)}if(D.isPointLight){let te=k.camera,Le=k.matrix,Y=D.distance||te.far;Y!==te.far&&(te.far=Y,te.updateProjectionMatrix()),La.setFromMatrixPosition(D.matrixWorld),te.position.copy(La),ed.copy(te.position),ed.add(Wb[ae]),te.up.copy(qb[ae]),te.lookAt(ed),te.updateMatrixWorld(),Le.makeTranslation(-La.x,-La.y,-La.z),Lm.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Lm,te.coordinateSystem,te.reversedDepth)}else k.updateMatrices(D);n=k.getFrustum(),b(I,_,k.camera,D,this.type)}k.isPointLightShadow!==!0&&this.type===mo&&m(k,_),k.needsUpdate=!1}x=this.type,p.needsUpdate=!1,r.setRenderTarget(S,R,E)};function m(w,I){let _=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Bn(i.x,i.y,{format:Us,type:Wi})),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(I,null,_,u,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(I,null,_,f,v,null)}function y(w,I,_,S){let R=null,E=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)R=E;else if(R=_.isPointLight===!0?c:a,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let N=R.uuid,F=I.uuid,O=l[N];O===void 0&&(O={},l[N]=O);let L=O[F];L===void 0&&(L=R.clone(),O[F]=L,I.addEventListener("dispose",T)),R=L}if(R.visible=I.visible,R.wireframe=I.wireframe,S===mo?R.side=I.shadowSide!==null?I.shadowSide:I.side:R.side=I.shadowSide!==null?I.shadowSide:d[I.side],R.alphaMap=I.alphaMap,R.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,R.map=I.map,R.clipShadows=I.clipShadows,R.clippingPlanes=I.clippingPlanes,R.clipIntersection=I.clipIntersection,R.displacementMap=I.displacementMap,R.displacementScale=I.displacementScale,R.displacementBias=I.displacementBias,R.wireframeLinewidth=I.wireframeLinewidth,R.linewidth=I.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=r.properties.get(R);N.light=_}return R}function b(w,I,_,S,R){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===mo)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let F=e.update(w),O=w.material;if(Array.isArray(O)){let L=F.groups;for(let D=0,k=L.length;D<k;D++){let X=L[D],$=O[X.materialIndex];if($&&$.visible){let se=y(w,$,S,R);w.onBeforeShadow(r,w,I,_,F,se,X),r.renderBufferDirect(_,null,F,se,w,X),w.onAfterShadow(r,w,I,_,F,se,X)}}}else if(O.visible){let L=y(w,O,S,R);w.onBeforeShadow(r,w,I,_,F,L,null),r.renderBufferDirect(_,null,F,L,w,null),w.onAfterShadow(r,w,I,_,F,L,null)}}let N=w.children;for(let F=0,O=N.length;F<O;F++)b(N[F],I,_,S,R)}function T(w){w.target.removeEventListener("dispose",T);for(let _ in l){let S=l[_],R=w.target.uuid;R in S&&(S[R].dispose(),delete S[R])}}}function Yb(r,e){function t(){let G=!1,xe=new Ft,ne=null,Ne=new Ft(0,0,0,0);return{setMask:function(Se){ne!==Se&&!G&&(r.colorMask(Se,Se,Se,Se),ne=Se)},setLocked:function(Se){G=Se},setClear:function(Se,he,qe,Ge,Tt){Tt===!0&&(Se*=Ge,he*=Ge,qe*=Ge),xe.set(Se,he,qe,Ge),Ne.equals(xe)===!1&&(r.clearColor(Se,he,qe,Ge),Ne.copy(xe))},reset:function(){G=!1,ne=null,Ne.set(-1,0,0,0)}}}function n(){let G=!1,xe=!1,ne=null,Ne=null,Se=null;return{setReversed:function(he){if(xe!==he){let qe=e.get("EXT_clip_control");he?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),xe=he;let Ge=Se;Se=null,this.setClear(Ge)}},getReversed:function(){return xe},setTest:function(he){he?Q(r.DEPTH_TEST):Me(r.DEPTH_TEST)},setMask:function(he){ne!==he&&!G&&(r.depthMask(he),ne=he)},setFunc:function(he){if(xe&&(he=om[he]),Ne!==he){switch(he){case Ll:r.depthFunc(r.NEVER);break;case Nl:r.depthFunc(r.ALWAYS);break;case Fl:r.depthFunc(r.LESS);break;case sr:r.depthFunc(r.LEQUAL);break;case Dl:r.depthFunc(r.EQUAL);break;case Bl:r.depthFunc(r.GEQUAL);break;case Jr:r.depthFunc(r.GREATER);break;case Ul:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ne=he}},setLocked:function(he){G=he},setClear:function(he){Se!==he&&(Se=he,xe&&(he=1-he),r.clearDepth(he))},reset:function(){G=!1,ne=null,Ne=null,Se=null,xe=!1}}}function i(){let G=!1,xe=null,ne=null,Ne=null,Se=null,he=null,qe=null,Ge=null,Tt=null;return{setTest:function(dt){G||(dt?Q(r.STENCIL_TEST):Me(r.STENCIL_TEST))},setMask:function(dt){xe!==dt&&!G&&(r.stencilMask(dt),xe=dt)},setFunc:function(dt,Tn,Dt){(ne!==dt||Ne!==Tn||Se!==Dt)&&(r.stencilFunc(dt,Tn,Dt),ne=dt,Ne=Tn,Se=Dt)},setOp:function(dt,Tn,Dt){(he!==dt||qe!==Tn||Ge!==Dt)&&(r.stencilOp(dt,Tn,Dt),he=dt,qe=Tn,Ge=Dt)},setLocked:function(dt){G=dt},setClear:function(dt){Tt!==dt&&(r.clearStencil(dt),Tt=dt)},reset:function(){G=!1,xe=null,ne=null,Ne=null,Se=null,he=null,qe=null,Ge=null,Tt=null}}}let s=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],v=null,p=!1,x=null,m=null,y=null,b=null,T=null,w=null,I=null,_=new je(0,0,0),S=0,R=!1,E=null,N=null,F=null,O=null,L=null,D=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,$=r.getParameter(r.VERSION);$.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec($)[1]),k=X>=1):$.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),k=X>=2);let se=null,ae={},te=r.getParameter(r.SCISSOR_BOX),Le=r.getParameter(r.VIEWPORT),Y=new Ft().fromArray(te),re=new Ft().fromArray(Le);function B(G,xe,ne,Ne){let Se=new Uint8Array(4),he=r.createTexture();r.bindTexture(G,he),r.texParameteri(G,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(G,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let qe=0;qe<ne;qe++)G===r.TEXTURE_3D||G===r.TEXTURE_2D_ARRAY?r.texImage3D(xe,0,r.RGBA,1,1,Ne,0,r.RGBA,r.UNSIGNED_BYTE,Se):r.texImage2D(xe+qe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Se);return he}let J={};J[r.TEXTURE_2D]=B(r.TEXTURE_2D,r.TEXTURE_2D,1),J[r.TEXTURE_CUBE_MAP]=B(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[r.TEXTURE_2D_ARRAY]=B(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),J[r.TEXTURE_3D]=B(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(r.DEPTH_TEST),o.setFunc(sr),oe(!1),me(Tu),Q(r.CULL_FACE),ze(Hi);function Q(G){h[G]!==!0&&(r.enable(G),h[G]=!0)}function Me(G){h[G]!==!1&&(r.disable(G),h[G]=!1)}function Ie(G,xe){return u[G]!==xe?(r.bindFramebuffer(G,xe),u[G]=xe,G===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=xe),G===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=xe),!0):!1}function Ue(G,xe){let ne=g,Ne=!1;if(G){ne=f.get(xe),ne===void 0&&(ne=[],f.set(xe,ne));let Se=G.textures;if(ne.length!==Se.length||ne[0]!==r.COLOR_ATTACHMENT0){for(let he=0,qe=Se.length;he<qe;he++)ne[he]=r.COLOR_ATTACHMENT0+he;ne.length=Se.length,Ne=!0}}else ne[0]!==r.BACK&&(ne[0]=r.BACK,Ne=!0);Ne&&r.drawBuffers(ne)}function pe(G){return v!==G?(r.useProgram(G),v=G,!0):!1}let ve={[Ps]:r.FUNC_ADD,[Cp]:r.FUNC_SUBTRACT,[Rp]:r.FUNC_REVERSE_SUBTRACT};ve[Ip]=r.MIN,ve[Pp]=r.MAX;let we={[Lp]:r.ZERO,[Np]:r.ONE,[Fp]:r.SRC_COLOR,[Il]:r.SRC_ALPHA,[kp]:r.SRC_ALPHA_SATURATE,[Op]:r.DST_COLOR,[Bp]:r.DST_ALPHA,[Dp]:r.ONE_MINUS_SRC_COLOR,[Pl]:r.ONE_MINUS_SRC_ALPHA,[zp]:r.ONE_MINUS_DST_COLOR,[Up]:r.ONE_MINUS_DST_ALPHA,[Vp]:r.CONSTANT_COLOR,[Gp]:r.ONE_MINUS_CONSTANT_COLOR,[Hp]:r.CONSTANT_ALPHA,[Wp]:r.ONE_MINUS_CONSTANT_ALPHA};function ze(G,xe,ne,Ne,Se,he,qe,Ge,Tt,dt){if(G===Hi){p===!0&&(Me(r.BLEND),p=!1);return}if(p===!1&&(Q(r.BLEND),p=!0),G!==Ep){if(G!==x||dt!==R){if((m!==Ps||T!==Ps)&&(r.blendEquation(r.FUNC_ADD),m=Ps,T=Ps),dt)switch(G){case ir:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case pr:r.blendFunc(r.ONE,r.ONE);break;case Au:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Eu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:nt("WebGLState: Invalid blending: ",G);break}else switch(G){case ir:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case pr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Au:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eu:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",G);break}y=null,b=null,w=null,I=null,_.set(0,0,0),S=0,x=G,R=dt}return}Se=Se||xe,he=he||ne,qe=qe||Ne,(xe!==m||Se!==T)&&(r.blendEquationSeparate(ve[xe],ve[Se]),m=xe,T=Se),(ne!==y||Ne!==b||he!==w||qe!==I)&&(r.blendFuncSeparate(we[ne],we[Ne],we[he],we[qe]),y=ne,b=Ne,w=he,I=qe),(Ge.equals(_)===!1||Tt!==S)&&(r.blendColor(Ge.r,Ge.g,Ge.b,Tt),_.copy(Ge),S=Tt),x=G,R=!1}function Ee(G,xe){G.side===nn?Me(r.CULL_FACE):Q(r.CULL_FACE);let ne=G.side===On;xe&&(ne=!ne),oe(ne),G.blending===ir&&G.transparent===!1?ze(Hi):ze(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);let Ne=G.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),U(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Q(r.SAMPLE_ALPHA_TO_COVERAGE):Me(r.SAMPLE_ALPHA_TO_COVERAGE)}function oe(G){E!==G&&(G?r.frontFace(r.CW):r.frontFace(r.CCW),E=G)}function me(G){G!==wp?(Q(r.CULL_FACE),G!==N&&(G===Tu?r.cullFace(r.BACK):G===Tp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Me(r.CULL_FACE),N=G}function We(G){G!==F&&(k&&r.lineWidth(G),F=G)}function U(G,xe,ne){G?(Q(r.POLYGON_OFFSET_FILL),(O!==xe||L!==ne)&&(O=xe,L=ne,o.getReversed()&&(xe=-xe),r.polygonOffset(xe,ne))):Me(r.POLYGON_OFFSET_FILL)}function ee(G){G?Q(r.SCISSOR_TEST):Me(r.SCISSOR_TEST)}function fe(G){G===void 0&&(G=r.TEXTURE0+D-1),se!==G&&(r.activeTexture(G),se=G)}function _e(G,xe,ne){ne===void 0&&(se===null?ne=r.TEXTURE0+D-1:ne=se);let Ne=ae[ne];Ne===void 0&&(Ne={type:void 0,texture:void 0},ae[ne]=Ne),(Ne.type!==G||Ne.texture!==xe)&&(se!==ne&&(r.activeTexture(ne),se=ne),r.bindTexture(G,xe||J[G]),Ne.type=G,Ne.texture=xe)}function ue(){let G=ae[se];G!==void 0&&G.type!==void 0&&(r.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Ce(){try{r.compressedTexImage2D(...arguments)}catch(G){nt("WebGLState:",G)}}function P(){try{r.compressedTexImage3D(...arguments)}catch(G){nt("WebGLState:",G)}}function M(){try{r.texSubImage2D(...arguments)}catch(G){nt("WebGLState:",G)}}function q(){try{r.texSubImage3D(...arguments)}catch(G){nt("WebGLState:",G)}}function le(){try{r.compressedTexSubImage2D(...arguments)}catch(G){nt("WebGLState:",G)}}function ge(){try{r.compressedTexSubImage3D(...arguments)}catch(G){nt("WebGLState:",G)}}function be(){try{r.texStorage2D(...arguments)}catch(G){nt("WebGLState:",G)}}function Te(){try{r.texStorage3D(...arguments)}catch(G){nt("WebGLState:",G)}}function ie(){try{r.texImage2D(...arguments)}catch(G){nt("WebGLState:",G)}}function ce(){try{r.texImage3D(...arguments)}catch(G){nt("WebGLState:",G)}}function Pe(G){return d[G]!==void 0?d[G]:r.getParameter(G)}function ke(G,xe){d[G]!==xe&&(r.pixelStorei(G,xe),d[G]=xe)}function Ae(G){Y.equals(G)===!1&&(r.scissor(G.x,G.y,G.z,G.w),Y.copy(G))}function de(G){re.equals(G)===!1&&(r.viewport(G.x,G.y,G.z,G.w),re.copy(G))}function Qe(G,xe){let ne=l.get(xe);ne===void 0&&(ne=new WeakMap,l.set(xe,ne));let Ne=ne.get(G);Ne===void 0&&(Ne=r.getUniformBlockIndex(xe,G.name),ne.set(G,Ne))}function it(G,xe){let Ne=l.get(xe).get(G);c.get(xe)!==Ne&&(r.uniformBlockBinding(xe,Ne,G.__bindingPointIndex),c.set(xe,Ne))}function ft(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},se=null,ae={},u={},f=new WeakMap,g=[],v=null,p=!1,x=null,m=null,y=null,b=null,T=null,w=null,I=null,_=new je(0,0,0),S=0,R=!1,E=null,N=null,F=null,O=null,L=null,Y.set(0,0,r.canvas.width,r.canvas.height),re.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Q,disable:Me,bindFramebuffer:Ie,drawBuffers:Ue,useProgram:pe,setBlending:ze,setMaterial:Ee,setFlipSided:oe,setCullFace:me,setLineWidth:We,setPolygonOffset:U,setScissorTest:ee,activeTexture:fe,bindTexture:_e,unbindTexture:ue,compressedTexImage2D:Ce,compressedTexImage3D:P,texImage2D:ie,texImage3D:ce,pixelStorei:ke,getParameter:Pe,updateUBOMapping:Qe,uniformBlockBinding:it,texStorage2D:be,texStorage3D:Te,texSubImage2D:M,texSubImage3D:q,compressedTexSubImage2D:le,compressedTexSubImage3D:ge,scissor:Ae,viewport:de,reset:ft}}function jb(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,M){return g?new OffscreenCanvas(P,M):to("canvas")}function p(P,M,q){let le=1,ge=Ce(P);if((ge.width>q||ge.height>q)&&(le=q/Math.max(ge.width,ge.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let be=Math.floor(le*ge.width),Te=Math.floor(le*ge.height);u===void 0&&(u=v(be,Te));let ie=M?v(be,Te):u;return ie.width=be,ie.height=Te,ie.getContext("2d").drawImage(P,0,0,be,Te),$e("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+be+"x"+Te+")."),ie}else return"data"in P&&$e("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),P;return P}function x(P){return P.generateMipmaps}function m(P){r.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(P,M,q,le,ge,be=!1){if(P!==null){if(r[P]!==void 0)return r[P];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Te;le&&(Te=e.get("EXT_texture_norm16"),Te||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=M;if(M===r.RED&&(q===r.FLOAT&&(ie=r.R32F),q===r.HALF_FLOAT&&(ie=r.R16F),q===r.UNSIGNED_BYTE&&(ie=r.R8),q===r.UNSIGNED_SHORT&&Te&&(ie=Te.R16_EXT),q===r.SHORT&&Te&&(ie=Te.R16_SNORM_EXT)),M===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(ie=r.R8UI),q===r.UNSIGNED_SHORT&&(ie=r.R16UI),q===r.UNSIGNED_INT&&(ie=r.R32UI),q===r.BYTE&&(ie=r.R8I),q===r.SHORT&&(ie=r.R16I),q===r.INT&&(ie=r.R32I)),M===r.RG&&(q===r.FLOAT&&(ie=r.RG32F),q===r.HALF_FLOAT&&(ie=r.RG16F),q===r.UNSIGNED_BYTE&&(ie=r.RG8),q===r.UNSIGNED_SHORT&&Te&&(ie=Te.RG16_EXT),q===r.SHORT&&Te&&(ie=Te.RG16_SNORM_EXT)),M===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(ie=r.RG8UI),q===r.UNSIGNED_SHORT&&(ie=r.RG16UI),q===r.UNSIGNED_INT&&(ie=r.RG32UI),q===r.BYTE&&(ie=r.RG8I),q===r.SHORT&&(ie=r.RG16I),q===r.INT&&(ie=r.RG32I)),M===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(ie=r.RGB8UI),q===r.UNSIGNED_SHORT&&(ie=r.RGB16UI),q===r.UNSIGNED_INT&&(ie=r.RGB32UI),q===r.BYTE&&(ie=r.RGB8I),q===r.SHORT&&(ie=r.RGB16I),q===r.INT&&(ie=r.RGB32I)),M===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(ie=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(ie=r.RGBA16UI),q===r.UNSIGNED_INT&&(ie=r.RGBA32UI),q===r.BYTE&&(ie=r.RGBA8I),q===r.SHORT&&(ie=r.RGBA16I),q===r.INT&&(ie=r.RGBA32I)),M===r.RGB&&(q===r.UNSIGNED_SHORT&&Te&&(ie=Te.RGB16_EXT),q===r.SHORT&&Te&&(ie=Te.RGB16_SNORM_EXT),q===r.UNSIGNED_INT_5_9_9_9_REV&&(ie=r.RGB9_E5),q===r.UNSIGNED_INT_10F_11F_11F_REV&&(ie=r.R11F_G11F_B10F)),M===r.RGBA){let ce=be?Jo:xt.getTransfer(ge);q===r.FLOAT&&(ie=r.RGBA32F),q===r.HALF_FLOAT&&(ie=r.RGBA16F),q===r.UNSIGNED_BYTE&&(ie=ce===It?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT&&Te&&(ie=Te.RGBA16_EXT),q===r.SHORT&&Te&&(ie=Te.RGBA16_SNORM_EXT),q===r.UNSIGNED_SHORT_4_4_4_4&&(ie=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(ie=r.RGB5_A1)}return(ie===r.R16F||ie===r.R32F||ie===r.RG16F||ie===r.RG32F||ie===r.RGBA16F||ie===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function T(P,M){let q;return P?M===null||M===vi||M===vo?q=r.DEPTH24_STENCIL8:M===Kn?q=r.DEPTH32F_STENCIL8:M===xo&&(q=r.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===vi||M===vo?q=r.DEPTH_COMPONENT24:M===Kn?q=r.DEPTH_COMPONENT32F:M===xo&&(q=r.DEPTH_COMPONENT16),q}function w(P,M){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qt&&P.minFilter!==en?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function I(P){let M=P.target;M.removeEventListener("dispose",I),S(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&d.delete(M)}function _(P){let M=P.target;M.removeEventListener("dispose",_),E(M)}function S(P){let M=n.get(P);if(M.__webglInit===void 0)return;let q=P.source,le=f.get(q);if(le){let ge=le[M.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&R(P),Object.keys(le).length===0&&f.delete(q)}n.remove(P)}function R(P){let M=n.get(P);r.deleteTexture(M.__webglTexture);let q=P.source,le=f.get(q);delete le[M.__cacheKey],o.memory.textures--}function E(P){let M=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(M.__webglFramebuffer[le]))for(let ge=0;ge<M.__webglFramebuffer[le].length;ge++)r.deleteFramebuffer(M.__webglFramebuffer[le][ge]);else r.deleteFramebuffer(M.__webglFramebuffer[le]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[le])}else{if(Array.isArray(M.__webglFramebuffer))for(let le=0;le<M.__webglFramebuffer.length;le++)r.deleteFramebuffer(M.__webglFramebuffer[le]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let le=0;le<M.__webglColorRenderbuffer.length;le++)M.__webglColorRenderbuffer[le]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[le]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let q=P.textures;for(let le=0,ge=q.length;le<ge;le++){let be=n.get(q[le]);be.__webglTexture&&(r.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(q[le])}n.remove(P)}let N=0;function F(){N=0}function O(){return N}function L(P){N=P}function D(){let P=N;return P>=i.maxTextures&&$e("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),N+=1,P}function k(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function X(P,M){let q=n.get(P);if(P.isVideoTexture&&_e(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let le=P.image;if(le===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(q,P,M);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+M)}function $(P,M){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Me(q,P,M);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+M)}function se(P,M){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Me(q,P,M);return}t.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+M)}function ae(P,M){let q=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&q.__version!==P.version){Ie(q,P,M);return}t.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+M)}let te={[Ls]:r.REPEAT,[ni]:r.CLAMP_TO_EDGE,[Qr]:r.MIRRORED_REPEAT},Le={[Qt]:r.NEAREST,[lc]:r.NEAREST_MIPMAP_NEAREST,[gr]:r.NEAREST_MIPMAP_LINEAR,[en]:r.LINEAR,[go]:r.LINEAR_MIPMAP_NEAREST,[xi]:r.LINEAR_MIPMAP_LINEAR},Y={[$p]:r.NEVER,[nm]:r.ALWAYS,[Jp]:r.LESS,[Xc]:r.LEQUAL,[Qp]:r.EQUAL,[Yc]:r.GEQUAL,[em]:r.GREATER,[tm]:r.NOTEQUAL};function re(P,M){if(M.type===Kn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===en||M.magFilter===go||M.magFilter===gr||M.magFilter===xi||M.minFilter===en||M.minFilter===go||M.minFilter===gr||M.minFilter===xi)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,te[M.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,te[M.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,te[M.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,Le[M.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,Le[M.minFilter]),M.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Y[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qt||M.minFilter!==gr&&M.minFilter!==xi||M.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function B(P,M){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",I));let le=M.source,ge=f.get(le);ge===void 0&&(ge={},f.set(le,ge));let be=k(M);if(be!==P.__cacheKey){ge[be]===void 0&&(ge[be]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ge[be].usedTimes++;let Te=ge[P.__cacheKey];Te!==void 0&&(ge[P.__cacheKey].usedTimes--,Te.usedTimes===0&&R(M)),P.__cacheKey=be,P.__webglTexture=ge[be].texture}return q}function J(P,M,q){return Math.floor(Math.floor(P/q)/M)}function Q(P,M,q,le){let be=P.updateRanges;if(be.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,M.width,M.height,q,le,M.data);else{be.sort((ke,Ae)=>ke.start-Ae.start);let Te=0;for(let ke=1;ke<be.length;ke++){let Ae=be[Te],de=be[ke],Qe=Ae.start+Ae.count,it=J(de.start,M.width,4),ft=J(Ae.start,M.width,4);de.start<=Qe+1&&it===ft&&J(de.start+de.count-1,M.width,4)===it?Ae.count=Math.max(Ae.count,de.start+de.count-Ae.start):(++Te,be[Te]=de)}be.length=Te+1;let ie=t.getParameter(r.UNPACK_ROW_LENGTH),ce=t.getParameter(r.UNPACK_SKIP_PIXELS),Pe=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,M.width);for(let ke=0,Ae=be.length;ke<Ae;ke++){let de=be[ke],Qe=Math.floor(de.start/4),it=Math.ceil(de.count/4),ft=Qe%M.width,G=Math.floor(Qe/M.width),xe=it,ne=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ft),t.pixelStorei(r.UNPACK_SKIP_ROWS,G),t.texSubImage2D(r.TEXTURE_2D,0,ft,G,xe,ne,q,le,M.data)}P.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,ie),t.pixelStorei(r.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(r.UNPACK_SKIP_ROWS,Pe)}}function Me(P,M,q){let le=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(le=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(le=r.TEXTURE_3D);let ge=B(P,M),be=M.source;t.bindTexture(le,P.__webglTexture,r.TEXTURE0+q);let Te=n.get(be);if(be.version!==Te.__version||ge===!0){if(t.activeTexture(r.TEXTURE0+q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ne=xt.getPrimaries(xt.workingColorSpace),Ne=M.colorSpace===ms?null:xt.getPrimaries(M.colorSpace),Se=M.colorSpace===ms||ne===Ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment);let ce=p(M.image,!1,i.maxTextureSize);ce=ue(M,ce);let Pe=s.convert(M.format,M.colorSpace),ke=s.convert(M.type),Ae=b(M.internalFormat,Pe,ke,M.normalized,M.colorSpace,M.isVideoTexture);re(le,M);let de,Qe=M.mipmaps,it=M.isVideoTexture!==!0,ft=Te.__version===void 0||ge===!0,G=be.dataReady,xe=w(M,ce);if(M.isDepthTexture)Ae=T(M.format===Bs,M.type),ft&&(it?t.texStorage2D(r.TEXTURE_2D,1,Ae,ce.width,ce.height):t.texImage2D(r.TEXTURE_2D,0,Ae,ce.width,ce.height,0,Pe,ke,null));else if(M.isDataTexture)if(Qe.length>0){it&&ft&&t.texStorage2D(r.TEXTURE_2D,xe,Ae,Qe[0].width,Qe[0].height);for(let ne=0,Ne=Qe.length;ne<Ne;ne++)de=Qe[ne],it?G&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,de.width,de.height,Pe,ke,de.data):t.texImage2D(r.TEXTURE_2D,ne,Ae,de.width,de.height,0,Pe,ke,de.data);M.generateMipmaps=!1}else it?(ft&&t.texStorage2D(r.TEXTURE_2D,xe,Ae,ce.width,ce.height),G&&Q(M,ce,Pe,ke)):t.texImage2D(r.TEXTURE_2D,0,Ae,ce.width,ce.height,0,Pe,ke,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){it&&ft&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,Ae,Qe[0].width,Qe[0].height,ce.depth);for(let ne=0,Ne=Qe.length;ne<Ne;ne++)if(de=Qe[ne],M.format!==$n)if(Pe!==null)if(it){if(G)if(M.layerUpdates.size>0){let Se=ju(de.width,de.height,M.format,M.type);for(let he of M.layerUpdates){let qe=de.data.subarray(he*Se/de.data.BYTES_PER_ELEMENT,(he+1)*Se/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,he,de.width,de.height,1,Pe,qe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,ce.depth,Pe,de.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ne,Ae,de.width,de.height,ce.depth,0,de.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?G&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,ce.depth,Pe,ke,de.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ne,Ae,de.width,de.height,ce.depth,0,Pe,ke,de.data)}else{it&&ft&&t.texStorage2D(r.TEXTURE_2D,xe,Ae,Qe[0].width,Qe[0].height);for(let ne=0,Ne=Qe.length;ne<Ne;ne++)de=Qe[ne],M.format!==$n?Pe!==null?it?G&&t.compressedTexSubImage2D(r.TEXTURE_2D,ne,0,0,de.width,de.height,Pe,de.data):t.compressedTexImage2D(r.TEXTURE_2D,ne,Ae,de.width,de.height,0,de.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?G&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,de.width,de.height,Pe,ke,de.data):t.texImage2D(r.TEXTURE_2D,ne,Ae,de.width,de.height,0,Pe,ke,de.data)}else if(M.isDataArrayTexture)if(it){if(ft&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,Ae,ce.width,ce.height,ce.depth),G)if(M.layerUpdates.size>0){let ne=ju(ce.width,ce.height,M.format,M.type);for(let Ne of M.layerUpdates){let Se=ce.data.subarray(Ne*ne/ce.data.BYTES_PER_ELEMENT,(Ne+1)*ne/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ne,ce.width,ce.height,1,Pe,ke,Se)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Pe,ke,ce.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ae,ce.width,ce.height,ce.depth,0,Pe,ke,ce.data);else if(M.isData3DTexture)it?(ft&&t.texStorage3D(r.TEXTURE_3D,xe,Ae,ce.width,ce.height,ce.depth),G&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Pe,ke,ce.data)):t.texImage3D(r.TEXTURE_3D,0,Ae,ce.width,ce.height,ce.depth,0,Pe,ke,ce.data);else if(M.isFramebufferTexture){if(ft)if(it)t.texStorage2D(r.TEXTURE_2D,xe,Ae,ce.width,ce.height);else{let ne=ce.width,Ne=ce.height;for(let Se=0;Se<xe;Se++)t.texImage2D(r.TEXTURE_2D,Se,Ae,ne,Ne,0,Pe,ke,null),ne>>=1,Ne>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in r){let ne=r.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),ce.parentNode!==ne){ne.appendChild(ce),d.add(M),ne.onpaint=Ge=>{let Tt=Ge.changedElements;for(let dt of d)Tt.includes(dt.image)&&(dt.needsUpdate=!0)},ne.requestPaint();return}let Ne=0,Se=r.RGBA,he=r.RGBA,qe=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,Ne,Se,he,qe,ce),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Qe.length>0){if(it&&ft){let ne=Ce(Qe[0]);t.texStorage2D(r.TEXTURE_2D,xe,Ae,ne.width,ne.height)}for(let ne=0,Ne=Qe.length;ne<Ne;ne++)de=Qe[ne],it?G&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,Pe,ke,de):t.texImage2D(r.TEXTURE_2D,ne,Ae,Pe,ke,de);M.generateMipmaps=!1}else if(it){if(ft){let ne=Ce(ce);t.texStorage2D(r.TEXTURE_2D,xe,Ae,ne.width,ne.height)}G&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Pe,ke,ce)}else t.texImage2D(r.TEXTURE_2D,0,Ae,Pe,ke,ce);x(M)&&m(le),Te.__version=be.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Ie(P,M,q){if(M.image.length!==6)return;let le=B(P,M),ge=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+q);let be=n.get(ge);if(ge.version!==be.__version||le===!0){t.activeTexture(r.TEXTURE0+q);let Te=xt.getPrimaries(xt.workingColorSpace),ie=M.colorSpace===ms?null:xt.getPrimaries(M.colorSpace),ce=M.colorSpace===ms||Te===ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Pe=M.isCompressedTexture||M.image[0].isCompressedTexture,ke=M.image[0]&&M.image[0].isDataTexture,Ae=[];for(let he=0;he<6;he++)!Pe&&!ke?Ae[he]=p(M.image[he],!0,i.maxCubemapSize):Ae[he]=ke?M.image[he].image:M.image[he],Ae[he]=ue(M,Ae[he]);let de=Ae[0],Qe=s.convert(M.format,M.colorSpace),it=s.convert(M.type),ft=b(M.internalFormat,Qe,it,M.normalized,M.colorSpace),G=M.isVideoTexture!==!0,xe=be.__version===void 0||le===!0,ne=ge.dataReady,Ne=w(M,de);re(r.TEXTURE_CUBE_MAP,M);let Se;if(Pe){G&&xe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ne,ft,de.width,de.height);for(let he=0;he<6;he++){Se=Ae[he].mipmaps;for(let qe=0;qe<Se.length;qe++){let Ge=Se[qe];M.format!==$n?Qe!==null?G?ne&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe,0,0,Ge.width,Ge.height,Qe,Ge.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe,ft,Ge.width,Ge.height,0,Ge.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe,0,0,Ge.width,Ge.height,Qe,it,Ge.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe,ft,Ge.width,Ge.height,0,Qe,it,Ge.data)}}}else{if(Se=M.mipmaps,G&&xe){Se.length>0&&Ne++;let he=Ce(Ae[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ne,ft,he.width,he.height)}for(let he=0;he<6;he++)if(ke){G?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ae[he].width,Ae[he].height,Qe,it,Ae[he].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ft,Ae[he].width,Ae[he].height,0,Qe,it,Ae[he].data);for(let qe=0;qe<Se.length;qe++){let Tt=Se[qe].image[he].image;G?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe+1,0,0,Tt.width,Tt.height,Qe,it,Tt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe+1,ft,Tt.width,Tt.height,0,Qe,it,Tt.data)}}else{G?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Qe,it,Ae[he]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ft,Qe,it,Ae[he]);for(let qe=0;qe<Se.length;qe++){let Ge=Se[qe];G?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe+1,0,0,Qe,it,Ge.image[he]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe+1,ft,Qe,it,Ge.image[he])}}}x(M)&&m(r.TEXTURE_CUBE_MAP),be.__version=ge.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Ue(P,M,q,le,ge,be){let Te=s.convert(q.format,q.colorSpace),ie=s.convert(q.type),ce=b(q.internalFormat,Te,ie,q.normalized,q.colorSpace),Pe=n.get(M),ke=n.get(q);if(ke.__renderTarget=M,!Pe.__hasExternalTextures){let Ae=Math.max(1,M.width>>be),de=Math.max(1,M.height>>be);ge===r.TEXTURE_3D||ge===r.TEXTURE_2D_ARRAY?t.texImage3D(ge,be,ce,Ae,de,M.depth,0,Te,ie,null):t.texImage2D(ge,be,ce,Ae,de,0,Te,ie,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),fe(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,le,ge,ke.__webglTexture,0,ee(M)):(ge===r.TEXTURE_2D||ge>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,le,ge,ke.__webglTexture,be),t.bindFramebuffer(r.FRAMEBUFFER,null)}function pe(P,M,q){if(r.bindRenderbuffer(r.RENDERBUFFER,P),M.depthBuffer){let le=M.depthTexture,ge=le&&le.isDepthTexture?le.type:null,be=T(M.stencilBuffer,ge),Te=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;fe(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ee(M),be,M.width,M.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,ee(M),be,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,be,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Te,r.RENDERBUFFER,P)}else{let le=M.textures;for(let ge=0;ge<le.length;ge++){let be=le[ge],Te=s.convert(be.format,be.colorSpace),ie=s.convert(be.type),ce=b(be.internalFormat,Te,ie,be.normalized,be.colorSpace);fe(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ee(M),ce,M.width,M.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,ee(M),ce,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,ce,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ve(P,M,q){let le=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ge=n.get(M.depthTexture);if(ge.__renderTarget=M,(!ge.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),le){if(ge.__webglInit===void 0&&(ge.__webglInit=!0,M.depthTexture.addEventListener("dispose",I)),ge.__webglTexture===void 0){ge.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,ge.__webglTexture),re(r.TEXTURE_CUBE_MAP,M.depthTexture);let Pe=s.convert(M.depthTexture.format),ke=s.convert(M.depthTexture.type),Ae;M.depthTexture.format===Fi?Ae=r.DEPTH_COMPONENT24:M.depthTexture.format===Bs&&(Ae=r.DEPTH24_STENCIL8);for(let de=0;de<6;de++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ae,M.width,M.height,0,Pe,ke,null)}}else X(M.depthTexture,0);let be=ge.__webglTexture,Te=ee(M),ie=le?r.TEXTURE_CUBE_MAP_POSITIVE_X+q:r.TEXTURE_2D,ce=M.depthTexture.format===Bs?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(M.depthTexture.format===Fi)fe(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ce,ie,be,0,Te):r.framebufferTexture2D(r.FRAMEBUFFER,ce,ie,be,0);else if(M.depthTexture.format===Bs)fe(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ce,ie,be,0,Te):r.framebufferTexture2D(r.FRAMEBUFFER,ce,ie,be,0);else throw new Error("Unknown depthTexture format")}function we(P){let M=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let le=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),le){let ge=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,le.removeEventListener("dispose",ge)};le.addEventListener("dispose",ge),M.__depthDisposeCallback=ge}M.__boundDepthTexture=le}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let le=0;le<6;le++)ve(M.__webglFramebuffer[le],P,le);else{let le=P.texture.mipmaps;le&&le.length>0?ve(M.__webglFramebuffer[0],P,0):ve(M.__webglFramebuffer,P,0)}else if(q){M.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[le]),M.__webglDepthbuffer[le]===void 0)M.__webglDepthbuffer[le]=r.createRenderbuffer(),pe(M.__webglDepthbuffer[le],P,!1);else{let ge=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,be=M.__webglDepthbuffer[le];r.bindRenderbuffer(r.RENDERBUFFER,be),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,be)}}else{let le=P.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),pe(M.__webglDepthbuffer,P,!1);else{let ge=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,be=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,be),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,be)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function ze(P,M,q){let le=n.get(P);M!==void 0&&Ue(le.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&we(P)}function Ee(P){let M=P.texture,q=n.get(P),le=n.get(M);P.addEventListener("dispose",_);let ge=P.textures,be=P.isWebGLCubeRenderTarget===!0,Te=ge.length>1;if(Te||(le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture()),le.__version=M.version,o.memory.textures++),be){q.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[ie]=[];for(let ce=0;ce<M.mipmaps.length;ce++)q.__webglFramebuffer[ie][ce]=r.createFramebuffer()}else q.__webglFramebuffer[ie]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let ie=0;ie<M.mipmaps.length;ie++)q.__webglFramebuffer[ie]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(Te)for(let ie=0,ce=ge.length;ie<ce;ie++){let Pe=n.get(ge[ie]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&fe(P)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ie=0;ie<ge.length;ie++){let ce=ge[ie];q.__webglColorRenderbuffer[ie]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[ie]);let Pe=s.convert(ce.format,ce.colorSpace),ke=s.convert(ce.type),Ae=b(ce.internalFormat,Pe,ke,ce.normalized,ce.colorSpace,P.isXRRenderTarget===!0),de=ee(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,de,Ae,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.RENDERBUFFER,q.__webglColorRenderbuffer[ie])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),pe(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(be){t.bindTexture(r.TEXTURE_CUBE_MAP,le.__webglTexture),re(r.TEXTURE_CUBE_MAP,M);for(let ie=0;ie<6;ie++)if(M.mipmaps&&M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)Ue(q.__webglFramebuffer[ie][ce],P,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce);else Ue(q.__webglFramebuffer[ie],P,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);x(M)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ie=0,ce=ge.length;ie<ce;ie++){let Pe=ge[ie],ke=n.get(Pe),Ae=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ae=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ae,ke.__webglTexture),re(Ae,Pe),Ue(q.__webglFramebuffer,P,Pe,r.COLOR_ATTACHMENT0+ie,Ae,0),x(Pe)&&m(Ae)}t.unbindTexture()}else{let ie=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ie,le.__webglTexture),re(ie,M),M.mipmaps&&M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)Ue(q.__webglFramebuffer[ce],P,M,r.COLOR_ATTACHMENT0,ie,ce);else Ue(q.__webglFramebuffer,P,M,r.COLOR_ATTACHMENT0,ie,0);x(M)&&m(ie),t.unbindTexture()}P.depthBuffer&&we(P)}function oe(P){let M=P.textures;for(let q=0,le=M.length;q<le;q++){let ge=M[q];if(x(ge)){let be=y(P),Te=n.get(ge).__webglTexture;t.bindTexture(be,Te),m(be),t.unbindTexture()}}}let me=[],We=[];function U(P){if(P.samples>0){if(fe(P)===!1){let M=P.textures,q=P.width,le=P.height,ge=r.COLOR_BUFFER_BIT,be=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Te=n.get(P),ie=M.length>1;if(ie)for(let Pe=0;Pe<M.length;Pe++)t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let ce=P.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Pe=0;Pe<M.length;Pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ge|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ge|=r.STENCIL_BUFFER_BIT)),ie){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Te.__webglColorRenderbuffer[Pe]);let ke=n.get(M[Pe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ke,0)}r.blitFramebuffer(0,0,q,le,0,0,q,le,ge,r.NEAREST),c===!0&&(me.length=0,We.length=0,me.push(r.COLOR_ATTACHMENT0+Pe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(me.push(be),We.push(be),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,We)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ie)for(let Pe=0;Pe<M.length;Pe++){t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.RENDERBUFFER,Te.__webglColorRenderbuffer[Pe]);let ke=n.get(M[Pe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.TEXTURE_2D,ke,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let M=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function ee(P){return Math.min(i.maxSamples,P.samples)}function fe(P){let M=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function _e(P){let M=o.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function ue(P,M){let q=P.colorSpace,le=P.format,ge=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Dn&&q!==ms&&(xt.getTransfer(q)===It?(le!==$n||ge!==Wn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",q)),M}function Ce(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.getTextureUnits=O,this.setTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=$,this.setTexture3D=se,this.setTextureCube=ae,this.rebindTextures=ze,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=U,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=fe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Zb(r,e){function t(n,i=ms){let s,o=xt.getTransfer(i);if(n===Wn)return r.UNSIGNED_BYTE;if(n===hc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Ou)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Du)return r.BYTE;if(n===Bu)return r.SHORT;if(n===xo)return r.UNSIGNED_SHORT;if(n===cc)return r.INT;if(n===vi)return r.UNSIGNED_INT;if(n===Kn)return r.FLOAT;if(n===Wi)return r.HALF_FLOAT;if(n===zu)return r.ALPHA;if(n===ku)return r.RGB;if(n===$n)return r.RGBA;if(n===Fi)return r.DEPTH_COMPONENT;if(n===Bs)return r.DEPTH_STENCIL;if(n===dc)return r.RED;if(n===fc)return r.RED_INTEGER;if(n===Us)return r.RG;if(n===pc)return r.RG_INTEGER;if(n===mc)return r.RGBA_INTEGER;if(n===Sa||n===wa||n===Ta||n===Aa)if(o===It)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Sa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Sa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===xc||n===vc||n===yc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===gc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===bc||n===Mc||n===Sc||n===wc||n===Ea||n===Tc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===_c||n===bc)return o===It?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Mc)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sc)return s.COMPRESSED_R11_EAC;if(n===wc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return s.COMPRESSED_RG11_EAC;if(n===Tc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ac||n===Ec||n===Cc||n===Rc||n===Ic||n===Pc||n===Lc||n===Nc||n===Fc||n===Dc||n===Bc||n===Uc||n===Oc||n===zc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ac)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cc)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ic)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nc)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fc)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uc)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zc)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kc||n===Vc||n===Gc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===kc)return o===It?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hc||n===Wc||n===Ca||n===qc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Hc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vo?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Kb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$b=`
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

}`,ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:Kb,fragmentShader:$b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cd=class extends Di{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new ld,x={},m=t.getContextAttributes(),y=null,b=null,T=[],w=[],I=new lt,_=null,S=new _n;S.viewport=new Ft;let R=new _n;R.viewport=new Ft;let E=[S,R],N=new sc,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let J=T[B];return J===void 0&&(J=new ro,T[B]=J),J.getTargetRaySpace()},this.getControllerGrip=function(B){let J=T[B];return J===void 0&&(J=new ro,T[B]=J),J.getGripSpace()},this.getHand=function(B){let J=T[B];return J===void 0&&(J=new ro,T[B]=J),J.getHandSpace()};function L(B){let J=w.indexOf(B.inputSource);if(J===-1)return;let Q=T[J];Q!==void 0&&(Q.update(B.inputSource,B.frame,l||o),Q.dispatchEvent({type:B.type,data:B.inputSource}))}function D(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",k);for(let B=0;B<T.length;B++){let J=w[B];J!==null&&(w[B]=null,T[B].disconnect(J))}F=null,O=null,p.reset();for(let B in x)delete x[B];e.setRenderTarget(y),f=null,u=null,d=null,i=null,b=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",D),i.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,Me=null,Ie=null;m.depth&&(Ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=m.stencil?Bs:Fi,Me=m.stencil?vo:vi);let Ue={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Ue),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Bn(u.textureWidth,u.textureHeight,{format:$n,type:Wn,depthTexture:new cs(u.textureWidth,u.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Bn(f.framebufferWidth,f.framebufferHeight,{format:$n,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),re.setContext(i),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(B){for(let J=0;J<B.removed.length;J++){let Q=B.removed[J],Me=w.indexOf(Q);Me>=0&&(w[Me]=null,T[Me].disconnect(Q))}for(let J=0;J<B.added.length;J++){let Q=B.added[J],Me=w.indexOf(Q);if(Me===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=w.length){w.push(Q),Me=Ue;break}else if(w[Ue]===null){w[Ue]=Q,Me=Ue;break}if(Me===-1)break}let Ie=T[Me];Ie&&Ie.connect(Q)}}let X=new V,$=new V;function se(B,J,Q){X.setFromMatrixPosition(J.matrixWorld),$.setFromMatrixPosition(Q.matrixWorld);let Me=X.distanceTo($),Ie=J.projectionMatrix.elements,Ue=Q.projectionMatrix.elements,pe=Ie[14]/(Ie[10]-1),ve=Ie[14]/(Ie[10]+1),we=(Ie[9]+1)/Ie[5],ze=(Ie[9]-1)/Ie[5],Ee=(Ie[8]-1)/Ie[0],oe=(Ue[8]+1)/Ue[0],me=pe*Ee,We=pe*oe,U=Me/(-Ee+oe),ee=U*-Ee;if(J.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(ee),B.translateZ(U),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),Ie[10]===-1)B.projectionMatrix.copy(J.projectionMatrix),B.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let fe=pe+U,_e=ve+U,ue=me-ee,Ce=We+(Me-ee),P=we*ve/_e*fe,M=ze*ve/_e*fe;B.projectionMatrix.makePerspective(ue,Ce,P,M,fe,_e),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function ae(B,J){J===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(J.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let J=B.near,Q=B.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(Q=p.depthFar)),N.near=R.near=S.near=J,N.far=R.far=S.far=Q,(F!==N.near||O!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,O=N.far),N.layers.mask=B.layers.mask|6,S.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;let Me=B.parent,Ie=N.cameras;ae(N,Me);for(let Ue=0;Ue<Ie.length;Ue++)ae(Ie[Ue],Me);Ie.length===2?se(N,S,R):N.projectionMatrix.copy(S.projectionMatrix),te(B,N,Me)};function te(B,J,Q){Q===null?B.matrix.copy(J.matrixWorld):(B.matrix.copy(Q.matrixWorld),B.matrix.invert(),B.matrix.multiply(J.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(J.projectionMatrix),B.projectionMatrixInverse.copy(J.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ar*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(B){c=B,u!==null&&(u.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(B){return x[B]};let Le=null;function Y(B,J){if(h=J.getViewerPose(l||o),g=J,h!==null){let Q=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Me=!1;Q.length!==N.cameras.length&&(N.cameras.length=0,Me=!0);for(let ve=0;ve<Q.length;ve++){let we=Q[ve],ze=null;if(f!==null)ze=f.getViewport(we);else{let oe=d.getViewSubImage(u,we);ze=oe.viewport,ve===0&&(e.setRenderTargetTextures(b,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(b))}let Ee=E[ve];Ee===void 0&&(Ee=new _n,Ee.layers.enable(ve),Ee.viewport=new Ft,E[ve]=Ee),Ee.matrix.fromArray(we.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(we.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(ze.x,ze.y,ze.width,ze.height),ve===0&&(N.matrix.copy(Ee.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Me===!0&&N.cameras.push(Ee)}let Ie=i.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let ve=d.getDepthInformation(Q[0]);ve&&ve.isValid&&ve.texture&&p.init(ve,i.renderState)}if(Ie&&Ie.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let ve=0;ve<Q.length;ve++){let we=Q[ve].camera;if(we){let ze=x[we];ze||(ze=new ha,x[we]=ze);let Ee=d.getCameraImage(we);ze.sourceTexture=Ee}}}}for(let Q=0;Q<T.length;Q++){let Me=w[Q],Ie=T[Q];Me!==null&&Ie!==void 0&&Ie.update(Me,J,l||o)}Le&&Le(B,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let re=new Nm;re.setAnimationLoop(Y),this.setAnimationLoop=function(B){Le=B},this.dispose=function(){}}},Jb=new et,zm=new ht;zm.set(-1,0,0,0,1,0,0,0,1);function Qb(r,e){function t(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,qu(r)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function i(p,x,m,y,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(p,x):x.isMeshLambertMaterial?(s(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(p,x),d(p,x)):x.isMeshPhongMaterial?(s(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(p,x),u(p,x),x.isMeshPhysicalMaterial&&f(p,x,b)):x.isMeshMatcapMaterial?(s(p,x),g(p,x)):x.isMeshDepthMaterial?s(p,x):x.isMeshDistanceMaterial?(s(p,x),v(p,x)):x.isMeshNormalMaterial?s(p,x):x.isLineBasicMaterial?(o(p,x),x.isLineDashedMaterial&&a(p,x)):x.isPointsMaterial?c(p,x,m,y):x.isSpriteMaterial?l(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,t(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===On&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,t(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===On&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,t(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,t(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let m=e.get(x),y=m.envMap,b=m.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(Jb.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(zm),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,p.aoMapTransform))}function o(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform))}function a(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function c(p,x,m,y){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*m,p.scale.value=y*.5,x.map&&(p.map.value=x.map,t(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function l(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function d(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function u(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function f(p,x,m){p.ior.value=x.ior,x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===On&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=m.texture,p.transmissionSamplerSize.value.set(m.width,m.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,x){x.matcap&&(p.matcap.value=x.matcap)}function v(p,x){let m=e.get(x).light;p.referencePosition.value.setFromMatrixPosition(m.matrixWorld),p.nearDistance.value=m.shadow.camera.near,p.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function eM(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(m,y){let b=y.program;n.uniformBlockBinding(m,b)}function l(m,y){let b=i[m.id];b===void 0&&(g(m),b=h(m),i[m.id]=b,m.addEventListener("dispose",p));let T=y.program;n.updateUBOMapping(m,T);let w=e.render.frame;s[m.id]!==w&&(u(m),s[m.id]=w)}function h(m){let y=d();m.__bindingPointIndex=y;let b=r.createBuffer(),T=m.__size,w=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,T,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,b),b}function d(){for(let m=0;m<a;m++)if(o.indexOf(m)===-1)return o.push(m),m;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(m){let y=i[m.id],b=m.uniforms,T=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let w=0,I=b.length;w<I;w++){let _=Array.isArray(b[w])?b[w]:[b[w]];for(let S=0,R=_.length;S<R;S++){let E=_[S];if(f(E,w,S,T)===!0){let N=E.__offset,F=Array.isArray(E.value)?E.value:[E.value],O=0;for(let L=0;L<F.length;L++){let D=F[L],k=v(D);typeof D=="number"||typeof D=="boolean"?(E.__data[0]=D,r.bufferSubData(r.UNIFORM_BUFFER,N+O,E.__data)):D.isMatrix3?(E.__data[0]=D.elements[0],E.__data[1]=D.elements[1],E.__data[2]=D.elements[2],E.__data[3]=0,E.__data[4]=D.elements[3],E.__data[5]=D.elements[4],E.__data[6]=D.elements[5],E.__data[7]=0,E.__data[8]=D.elements[6],E.__data[9]=D.elements[7],E.__data[10]=D.elements[8],E.__data[11]=0):ArrayBuffer.isView(D)?E.__data.set(new D.constructor(D.buffer,D.byteOffset,E.__data.length)):(D.toArray(E.__data,O),O+=k.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,E.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(m,y,b,T){let w=m.value,I=y+"_"+b;if(T[I]===void 0)return typeof w=="number"||typeof w=="boolean"?T[I]=w:ArrayBuffer.isView(w)?T[I]=w.slice():T[I]=w.clone(),!0;{let _=T[I];if(typeof w=="number"||typeof w=="boolean"){if(_!==w)return T[I]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(_.equals(w)===!1)return _.copy(w),!0}}return!1}function g(m){let y=m.uniforms,b=0,T=16;for(let I=0,_=y.length;I<_;I++){let S=Array.isArray(y[I])?y[I]:[y[I]];for(let R=0,E=S.length;R<E;R++){let N=S[R],F=Array.isArray(N.value)?N.value:[N.value];for(let O=0,L=F.length;O<L;O++){let D=F[O],k=v(D),X=b%T,$=X%k.boundary,se=X+$;b+=$,se!==0&&T-se<k.storage&&(b+=T-se),N.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=k.storage}}}let w=b%T;return w>0&&(b+=T-w),m.__size=b,m.__cache={},this}function v(m){let y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=48,y.storage=48):m.isMatrix4?(y.boundary=64,y.storage=64):m.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",m),y}function p(m){let y=m.target;y.removeEventListener("dispose",p);let b=o.indexOf(y.__bindingPointIndex);o.splice(b,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function x(){for(let m in i)r.deleteBuffer(i[m]);o=[],i={},s={}}return{bind:c,update:l,dispose:x}}var tM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function nM(){return qi===null&&(qi=new co(tM,16,16,Us,Wi),qi.name="DFG_LUT",qi.minFilter=en,qi.magFilter=en,qi.wrapS=ni,qi.wrapT=ni,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var Jc=class{constructor(e={}){let{canvas:t=im(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Wn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=f,p=new Set([mc,pc,fc]),x=new Set([Wn,vi,xo,vo,hc,uc]),m=new Uint32Array(4),y=new Int32Array(4),b=new V,T=null,w=null,I=[],_=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,E=!1,N=null;this._outputColorSpace=Ut;let F=0,O=0,L=null,D=-1,k=null,X=new Ft,$=new Ft,se=null,ae=new je(0),te=0,Le=t.width,Y=t.height,re=1,B=null,J=null,Q=new Ft(0,0,Le,Y),Me=new Ft(0,0,Le,Y),Ie=!1,Ue=new ho,pe=!1,ve=!1,we=new et,ze=new V,Ee=new Ft,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function We(){return L===null?re:1}let U=n;function ee(C,H){return t.getContext(C,H)}try{let C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),U===null){let H="webgl2";if(U=ee(H,C),U===null)throw ee(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw nt("WebGLRenderer: "+C.message),C}let fe,_e,ue,Ce,P,M,q,le,ge,be,Te,ie,ce,Pe,ke,Ae,de,Qe,it,ft,G,xe,ne;function Ne(){fe=new c_(U),fe.init(),G=new Zb(U,fe),_e=new t_(U,fe,e,G),ue=new Yb(U,fe),_e.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),Ce=new d_(U),P=new Nb,M=new jb(U,fe,ue,P,_e,G,Ce),q=new l_(R),le=new gx(U),xe=new Qy(U,le),ge=new h_(U,le,Ce,xe),be=new p_(U,ge,le,xe,Ce),Qe=new f_(U,_e,M),ke=new n_(P),Te=new Lb(R,q,fe,_e,xe,ke),ie=new Qb(R,P),ce=new Db,Pe=new Vb(fe),de=new Jy(R,q,ue,be,g,c),Ae=new Xb(R,be,_e),ne=new eM(U,Ce,_e,ue),it=new e_(U,fe,Ce),ft=new u_(U,fe,Ce),Ce.programs=Te.programs,R.capabilities=_e,R.extensions=fe,R.properties=P,R.renderLists=ce,R.shadowMap=Ae,R.state=ue,R.info=Ce}Ne(),v!==Wn&&(S=new g_(v,t.width,t.height,i,s));let Se=new cd(R,U);this.xr=Se,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=fe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=fe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(C){C!==void 0&&(re=C,this.setSize(Le,Y,!1))},this.getSize=function(C){return C.set(Le,Y)},this.setSize=function(C,H,K=!0){if(Se.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=C,Y=H,t.width=Math.floor(C*re),t.height=Math.floor(H*re),K===!0&&(t.style.width=C+"px",t.style.height=H+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(Le*re,Y*re).floor()},this.setDrawingBufferSize=function(C,H,K){Le=C,Y=H,re=K,t.width=Math.floor(C*K),t.height=Math.floor(H*K),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(v===Wn){nt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){$e("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(X)},this.getViewport=function(C){return C.copy(Q)},this.setViewport=function(C,H,K,Z){C.isVector4?Q.set(C.x,C.y,C.z,C.w):Q.set(C,H,K,Z),ue.viewport(X.copy(Q).multiplyScalar(re).round())},this.getScissor=function(C){return C.copy(Me)},this.setScissor=function(C,H,K,Z){C.isVector4?Me.set(C.x,C.y,C.z,C.w):Me.set(C,H,K,Z),ue.scissor($.copy(Me).multiplyScalar(re).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(C){ue.setScissorTest(Ie=C)},this.setOpaqueSort=function(C){B=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,K=!0){let Z=0;if(C){let j=!1;if(L!==null){let Re=L.texture.format;j=p.has(Re)}if(j){let Re=L.texture.type,Be=x.has(Re),Fe=de.getClearColor(),He=de.getClearAlpha(),Ke=Fe.r,at=Fe.g,pt=Fe.b;Be?(m[0]=Ke,m[1]=at,m[2]=pt,m[3]=He,U.clearBufferuiv(U.COLOR,0,m)):(y[0]=Ke,y[1]=at,y[2]=pt,y[3]=He,U.clearBufferiv(U.COLOR,0,y))}else Z|=U.COLOR_BUFFER_BIT}H&&(Z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),de.dispose(),ce.dispose(),Pe.dispose(),P.dispose(),q.dispose(),be.dispose(),xe.dispose(),ne.dispose(),Te.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",vn),Se.removeEventListener("sessionend",Ji),Ln.stop()};function he(C){C.preventDefault(),Qo("WebGLRenderer: Context Lost."),E=!0}function qe(){Qo("WebGLRenderer: Context Restored."),E=!1;let C=Ce.autoReset,H=Ae.enabled,K=Ae.autoUpdate,Z=Ae.needsUpdate,j=Ae.type;Ne(),Ce.autoReset=C,Ae.enabled=H,Ae.autoUpdate=K,Ae.needsUpdate=Z,Ae.type=j}function Ge(C){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Tt(C){let H=C.target;H.removeEventListener("dispose",Tt),dt(H)}function dt(C){Tn(C),P.remove(C)}function Tn(C){let H=P.get(C).programs;H!==void 0&&(H.forEach(function(K){Te.releaseProgram(K)}),C.isShaderMaterial&&Te.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,K,Z,j,Re){H===null&&(H=oe);let Be=j.isMesh&&j.matrixWorld.determinant()<0,Fe=Xs(C,H,K,Z,j);ue.setMaterial(Z,Be);let He=K.index,Ke=1;if(Z.wireframe===!0){if(He=ge.getWireframeAttribute(K),He===void 0)return;Ke=2}let at=K.drawRange,pt=K.attributes.position,Xe=at.start*Ke,At=(at.start+at.count)*Ke;Re!==null&&(Xe=Math.max(Xe,Re.start*Ke),At=Math.min(At,(Re.start+Re.count)*Ke)),He!==null?(Xe=Math.max(Xe,0),At=Math.min(At,He.count)):pt!=null&&(Xe=Math.max(Xe,0),At=Math.min(At,pt.count));let Gt=At-Xe;if(Gt<0||Gt===1/0)return;xe.setup(j,Z,Fe,K,He);let Ot,yt=it;if(He!==null&&(Ot=le.get(He),yt=ft,yt.setIndex(Ot)),j.isMesh)Z.wireframe===!0?(ue.setLineWidth(Z.wireframeLinewidth*We()),yt.setMode(U.LINES)):yt.setMode(U.TRIANGLES);else if(j.isLine){let hn=Z.linewidth;hn===void 0&&(hn=1),ue.setLineWidth(hn*We()),j.isLineSegments?yt.setMode(U.LINES):j.isLineLoop?yt.setMode(U.LINE_LOOP):yt.setMode(U.LINE_STRIP)}else j.isPoints?yt.setMode(U.POINTS):j.isSprite&&yt.setMode(U.TRIANGLES);if(j.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))yt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let hn=j._multiDrawStarts,Oe=j._multiDrawCounts,Kt=j._multiDrawCount,mt=He?le.get(He).bytesPerElement:1,Nn=P.get(Z).currentProgram.getUniforms();for(let kn=0;kn<Kt;kn++)Nn.setValue(U,"_gl_DrawID",kn),yt.render(hn[kn]/mt,Oe[kn])}else if(j.isInstancedMesh)yt.renderInstances(Xe,Gt,j.count);else if(K.isInstancedBufferGeometry){let hn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Oe=Math.min(K.instanceCount,hn);yt.renderInstances(Xe,Gt,Oe)}else yt.render(Xe,Gt)};function Dt(C,H,K){C.transparent===!0&&C.side===nn&&C.forceSinglePass===!1?(C.side=On,C.needsUpdate=!0,Mi(C,H,K),C.side=pi,C.needsUpdate=!0,Mi(C,H,K),C.side=nn):Mi(C,H,K)}this.compile=function(C,H,K=null){K===null&&(K=C),w=Pe.get(K),w.init(H),_.push(w),K.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),C!==K&&C.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),w.setupLights();let Z=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Re=j.material;if(Re)if(Array.isArray(Re))for(let Be=0;Be<Re.length;Be++){let Fe=Re[Be];Dt(Fe,K,j),Z.add(Fe)}else Dt(Re,K,j),Z.add(Re)}),w=_.pop(),Z},this.compileAsync=function(C,H,K=null){let Z=this.compile(C,H,K);return new Promise(j=>{function Re(){if(Z.forEach(function(Be){P.get(Be).currentProgram.isReady()&&Z.delete(Be)}),Z.size===0){j(C);return}setTimeout(Re,10)}fe.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let xn=null;function tt(C){xn&&xn(C)}function vn(){Ln.stop()}function Ji(){Ln.start()}let Ln=new Nm;Ln.setAnimationLoop(tt),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(C){xn=C,Se.setAnimationLoop(C),C===null?Ln.stop():Ln.start()},Se.addEventListener("sessionstart",vn),Se.addEventListener("sessionend",Ji),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;N!==null&&N.renderStart(C,H);let K=Se.enabled===!0&&Se.isPresenting===!0,Z=S!==null&&(L===null||K)&&S.begin(R,L);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(H),H=Se.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,H,L),w=Pe.get(C,_.length),w.init(H),w.state.textureUnits=M.getTextureUnits(),_.push(w),we.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ue.setFromProjectionMatrix(we,di,H.reversedDepth),ve=this.localClippingEnabled,pe=ke.init(this.clippingPlanes,ve),T=ce.get(C,I.length),T.init(),I.push(T),Se.enabled===!0&&Se.isPresenting===!0){let Be=R.xr.getDepthSensingMesh();Be!==null&&Cr(Be,H,-1/0,R.sortObjects)}Cr(C,H,0,R.sortObjects),T.finish(),R.sortObjects===!0&&T.sort(B,J),me=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,me&&de.addToRenderList(T,C),this.info.render.frame++,pe===!0&&ke.beginShadows();let j=w.state.shadowsArray;if(Ae.render(j,C,H),pe===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Z&&S.hasRenderPass())===!1){let Be=T.opaque,Fe=T.transmissive;if(w.setupLights(),H.isArrayCamera){let He=H.cameras;if(Fe.length>0)for(let Ke=0,at=He.length;Ke<at;Ke++){let pt=He[Ke];es(Be,Fe,C,pt)}me&&de.render(C);for(let Ke=0,at=He.length;Ke<at;Ke++){let pt=He[Ke];Qi(T,C,pt,pt.viewport)}}else Fe.length>0&&es(Be,Fe,C,H),me&&de.render(C),Qi(T,C,H)}L!==null&&O===0&&(M.updateMultisampleRenderTarget(L),M.updateRenderTargetMipmap(L)),Z&&S.end(R),C.isScene===!0&&C.onAfterRender(R,C,H),xe.resetDefaultState(),D=-1,k=null,_.pop(),_.length>0?(w=_[_.length-1],M.setTextureUnits(w.state.textureUnits),pe===!0&&ke.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,I.pop(),I.length>0?T=I[I.length-1]:T=null,N!==null&&N.renderEnd()};function Cr(C,H,K,Z){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLightProbeGrid)w.pushLightProbeGrid(C);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Ue.intersectsSprite(C)){Z&&Ee.setFromMatrixPosition(C.matrixWorld).applyMatrix4(we);let Be=be.update(C),Fe=C.material;Fe.visible&&T.push(C,Be,Fe,K,Ee.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Ue.intersectsObject(C))){let Be=be.update(C),Fe=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ee.copy(C.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Ee.copy(Be.boundingSphere.center)),Ee.applyMatrix4(C.matrixWorld).applyMatrix4(we)),Array.isArray(Fe)){let He=Be.groups;for(let Ke=0,at=He.length;Ke<at;Ke++){let pt=He[Ke],Xe=Fe[pt.materialIndex];Xe&&Xe.visible&&T.push(C,Be,Xe,K,Ee.z,pt)}}else Fe.visible&&T.push(C,Be,Fe,K,Ee.z,null)}}let Re=C.children;for(let Be=0,Fe=Re.length;Be<Fe;Be++)Cr(Re[Be],H,K,Z)}function Qi(C,H,K,Z){let{opaque:j,transmissive:Re,transparent:Be}=C;w.setupLightsView(K),pe===!0&&ke.setGlobalState(R.clippingPlanes,K),Z&&ue.viewport(X.copy(Z)),j.length>0&&bi(j,H,K),Re.length>0&&bi(Re,H,K),Be.length>0&&bi(Be,H,K),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function es(C,H,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let Xe=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new Bn(1,1,{generateMipmaps:!0,type:Xe?Wi:Wn,minFilter:xi,samples:Math.max(4,_e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Re=w.state.transmissionRenderTarget[Z.id],Be=Z.viewport||X;Re.setSize(Be.z*R.transmissionResolutionScale,Be.w*R.transmissionResolutionScale);let Fe=R.getRenderTarget(),He=R.getActiveCubeFace(),Ke=R.getActiveMipmapLevel();R.setRenderTarget(Re),R.getClearColor(ae),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),me&&de.render(K);let at=R.toneMapping;R.toneMapping=gi;let pt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),pe===!0&&ke.setGlobalState(R.clippingPlanes,Z),bi(C,K,Z),M.updateMultisampleRenderTarget(Re),M.updateRenderTargetMipmap(Re),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let At=0,Gt=H.length;At<Gt;At++){let Ot=H[At],{object:yt,geometry:hn,material:Oe,group:Kt}=Ot;if(Oe.side===nn&&yt.layers.test(Z.layers)){let mt=Oe.side;Oe.side=On,Oe.needsUpdate=!0,_s(yt,K,Z,hn,Oe,Kt),Oe.side=mt,Oe.needsUpdate=!0,Xe=!0}}Xe===!0&&(M.updateMultisampleRenderTarget(Re),M.updateRenderTargetMipmap(Re))}R.setRenderTarget(Fe,He,Ke),R.setClearColor(ae,te),pt!==void 0&&(Z.viewport=pt),R.toneMapping=at}function bi(C,H,K){let Z=H.isScene===!0?H.overrideMaterial:null;for(let j=0,Re=C.length;j<Re;j++){let Be=C[j],{object:Fe,geometry:He,group:Ke}=Be,at=Be.material;at.allowOverride===!0&&Z!==null&&(at=Z),Fe.layers.test(K.layers)&&_s(Fe,H,K,He,at,Ke)}}function _s(C,H,K,Z,j,Re){C.onBeforeRender(R,H,K,Z,j,Re),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(R,H,K,Z,C,Re),j.transparent===!0&&j.side===nn&&j.forceSinglePass===!1?(j.side=On,j.needsUpdate=!0,R.renderBufferDirect(K,H,Z,j,C,Re),j.side=pi,j.needsUpdate=!0,R.renderBufferDirect(K,H,Z,j,C,Re),j.side=nn):R.renderBufferDirect(K,H,Z,j,C,Re),C.onAfterRender(R,H,K,Z,j,Re)}function Mi(C,H,K){H.isScene!==!0&&(H=oe);let Z=P.get(C),j=w.state.lights,Re=w.state.shadowsArray,Be=j.state.version,Fe=Te.getParameters(C,j.state,Re,H,K,w.state.lightProbeGridArray),He=Te.getProgramCacheKey(Fe),Ke=Z.programs;Z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;let at=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Z.envMap=q.get(C.envMap||Z.environment,at),Z.envMapRotation=Z.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Ke===void 0&&(C.addEventListener("dispose",Tt),Ke=new Map,Z.programs=Ke);let pt=Ke.get(He);if(pt!==void 0){if(Z.currentProgram===pt&&Z.lightsStateVersion===Be)return Po(C,Fe),pt}else Fe.uniforms=Te.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,K,Fe),C.onBeforeCompile(Fe,R),pt=Te.acquireProgram(Fe,He),Ke.set(He,pt),Z.uniforms=Fe.uniforms;let Xe=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xe.clippingPlanes=ke.uniform),Po(C,Fe),Z.needsLights=Si(C),Z.lightsStateVersion=Be,Z.needsLights&&(Xe.ambientLightColor.value=j.state.ambient,Xe.lightProbe.value=j.state.probe,Xe.directionalLights.value=j.state.directional,Xe.directionalLightShadows.value=j.state.directionalShadow,Xe.spotLights.value=j.state.spot,Xe.spotLightShadows.value=j.state.spotShadow,Xe.rectAreaLights.value=j.state.rectArea,Xe.ltc_1.value=j.state.rectAreaLTC1,Xe.ltc_2.value=j.state.rectAreaLTC2,Xe.pointLights.value=j.state.point,Xe.pointLightShadows.value=j.state.pointShadow,Xe.hemisphereLights.value=j.state.hemi,Xe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Xe.spotLightMatrix.value=j.state.spotLightMatrix,Xe.spotLightMap.value=j.state.spotLightMap,Xe.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.lightProbeGrid=w.state.lightProbeGridArray.length>0,Z.currentProgram=pt,Z.uniformsList=null,pt}function Rr(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=bo.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Po(C,H){let K=P.get(C);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function bs(C,H){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;b.setFromMatrixPosition(H.matrixWorld);for(let K=0,Z=C.length;K<Z;K++){let j=C[K];if(j.texture!==null&&j.boundingBox.containsPoint(b))return j}return null}function Xs(C,H,K,Z,j){H.isScene!==!0&&(H=oe),M.resetTextureUnits();let Re=H.fog,Be=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,Fe=L===null?R.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:xt.workingColorSpace,He=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ke=q.get(Z.envMap||Be,He),at=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pt=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Xe=!!K.morphAttributes.position,At=!!K.morphAttributes.normal,Gt=!!K.morphAttributes.color,Ot=gi;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ot=R.toneMapping);let yt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,hn=yt!==void 0?yt.length:0,Oe=P.get(Z),Kt=w.state.lights;if(pe===!0&&(ve===!0||C!==k)){let Lt=C===k&&Z.id===D;ke.setState(Z,C,Lt)}let mt=!1;Z.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Kt.state.version||Oe.outputColorSpace!==Fe||j.isBatchedMesh&&Oe.batching===!1||!j.isBatchedMesh&&Oe.batching===!0||j.isBatchedMesh&&Oe.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Oe.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Oe.instancing===!1||!j.isInstancedMesh&&Oe.instancing===!0||j.isSkinnedMesh&&Oe.skinning===!1||!j.isSkinnedMesh&&Oe.skinning===!0||j.isInstancedMesh&&Oe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Oe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Oe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Oe.instancingMorph===!1&&j.morphTexture!==null||Oe.envMap!==Ke||Z.fog===!0&&Oe.fog!==Re||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ke.numPlanes||Oe.numIntersection!==ke.numIntersection)||Oe.vertexAlphas!==at||Oe.vertexTangents!==pt||Oe.morphTargets!==Xe||Oe.morphNormals!==At||Oe.morphColors!==Gt||Oe.toneMapping!==Ot||Oe.morphTargetsCount!==hn||!!Oe.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(mt=!0):(mt=!0,Oe.__version=Z.version);let Nn=Oe.currentProgram;mt===!0&&(Nn=Mi(Z,H,j),N&&Z.isNodeMaterial&&N.onUpdateProgram(Z,Nn,Oe));let kn=!1,Qn=!1,wi=!1,Rt=Nn.getUniforms(),zt=Oe.uniforms;if(ue.useProgram(Nn.program)&&(kn=!0,Qn=!0,wi=!0),Z.id!==D&&(D=Z.id,Qn=!0),Oe.needsLights){let Lt=bs(w.state.lightProbeGridArray,j);Oe.lightProbeGrid!==Lt&&(Oe.lightProbeGrid=Lt,Qn=!0)}if(kn||k!==C){ue.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Rt.setValue(U,"projectionMatrix",C.projectionMatrix),Rt.setValue(U,"viewMatrix",C.matrixWorldInverse);let Ai=Rt.map.cameraPosition;Ai!==void 0&&Ai.setValue(U,ze.setFromMatrixPosition(C.matrixWorld)),_e.logarithmicDepthBuffer&&Rt.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Rt.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),k!==C&&(k=C,Qn=!0,wi=!0)}if(Oe.needsLights&&(Kt.state.directionalShadowMap.length>0&&Rt.setValue(U,"directionalShadowMap",Kt.state.directionalShadowMap,M),Kt.state.spotShadowMap.length>0&&Rt.setValue(U,"spotShadowMap",Kt.state.spotShadowMap,M),Kt.state.pointShadowMap.length>0&&Rt.setValue(U,"pointShadowMap",Kt.state.pointShadowMap,M)),j.isSkinnedMesh){Rt.setOptional(U,j,"bindMatrix"),Rt.setOptional(U,j,"bindMatrixInverse");let Lt=j.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Rt.setValue(U,"boneTexture",Lt.boneTexture,M))}j.isBatchedMesh&&(Rt.setOptional(U,j,"batchingTexture"),Rt.setValue(U,"batchingTexture",j._matricesTexture,M),Rt.setOptional(U,j,"batchingIdTexture"),Rt.setValue(U,"batchingIdTexture",j._indirectTexture,M),Rt.setOptional(U,j,"batchingColorTexture"),j._colorsTexture!==null&&Rt.setValue(U,"batchingColorTexture",j._colorsTexture,M));let Ti=K.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&Qe.update(j,K,Nn),(Qn||Oe.receiveShadow!==j.receiveShadow)&&(Oe.receiveShadow=j.receiveShadow,Rt.setValue(U,"receiveShadow",j.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(zt.envMapIntensity.value=H.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=nM()),Qn){if(Rt.setValue(U,"toneMappingExposure",R.toneMappingExposure),Oe.needsLights&&ja(zt,wi),Re&&Z.fog===!0&&ie.refreshFogUniforms(zt,Re),ie.refreshMaterialUniforms(zt,Z,re,Y,w.state.transmissionRenderTarget[C.id]),Oe.needsLights&&Oe.lightProbeGrid){let Lt=Oe.lightProbeGrid;zt.probesSH.value=Lt.texture,zt.probesMin.value.copy(Lt.boundingBox.min),zt.probesMax.value.copy(Lt.boundingBox.max),zt.probesResolution.value.copy(Lt.resolution)}bo.upload(U,Rr(Oe),zt,M)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(bo.upload(U,Rr(Oe),zt,M),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Rt.setValue(U,"center",j.center),Rt.setValue(U,"modelViewMatrix",j.modelViewMatrix),Rt.setValue(U,"normalMatrix",j.normalMatrix),Rt.setValue(U,"modelMatrix",j.matrixWorld),Z.uniformsGroups!==void 0){let Lt=Z.uniformsGroups;for(let Ai=0,Ei=Lt.length;Ai<Ei;Ai++){let Pr=Lt[Ai];ne.update(Pr,Nn),ne.bind(Pr,Nn)}}return Nn}function ja(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function Si(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,H,K){let Z=P.get(C);Z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),P.get(C.texture).__webglTexture=H,P.get(C.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:K,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let K=P.get(C);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0};let oi=U.createFramebuffer();this.setRenderTarget=function(C,H=0,K=0){L=C,F=H,O=K;let Z=null,j=!1,Re=!1;if(C){let Fe=P.get(C);if(Fe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(U.FRAMEBUFFER,Fe.__webglFramebuffer),X.copy(C.viewport),$.copy(C.scissor),se=C.scissorTest,ue.viewport(X),ue.scissor($),ue.setScissorTest(se),D=-1;return}else if(Fe.__webglFramebuffer===void 0)M.setupRenderTarget(C);else if(Fe.__hasExternalTextures)M.rebindTextures(C,P.get(C.texture).__webglTexture,P.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let at=C.depthTexture;if(Fe.__boundDepthTexture!==at){if(at!==null&&P.has(at)&&(C.width!==at.image.width||C.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(C)}}let He=C.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Re=!0);let Ke=P.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ke[H])?Z=Ke[H][K]:Z=Ke[H],j=!0):C.samples>0&&M.useMultisampledRTT(C)===!1?Z=P.get(C).__webglMultisampledFramebuffer:Array.isArray(Ke)?Z=Ke[K]:Z=Ke,X.copy(C.viewport),$.copy(C.scissor),se=C.scissorTest}else X.copy(Q).multiplyScalar(re).floor(),$.copy(Me).multiplyScalar(re).floor(),se=Ie;if(K!==0&&(Z=oi),ue.bindFramebuffer(U.FRAMEBUFFER,Z)&&ue.drawBuffers(C,Z),ue.viewport(X),ue.scissor($),ue.setScissorTest(se),j){let Fe=P.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Fe.__webglTexture,K)}else if(Re){let Fe=H;for(let He=0;He<C.textures.length;He++){let Ke=P.get(C.textures[He]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+He,Ke.__webglTexture,K,Fe)}}else if(C!==null&&K!==0){let Fe=P.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Fe.__webglTexture,K)}D=-1},this.readRenderTargetPixels=function(C,H,K,Z,j,Re,Be,Fe=0){if(!(C&&C.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=P.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Be!==void 0&&(He=He[Be]),He){ue.bindFramebuffer(U.FRAMEBUFFER,He);try{let Ke=C.textures[Fe],at=Ke.format,pt=Ke.type;if(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Fe),!_e.textureFormatReadable(at)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(pt)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-Z&&K>=0&&K<=C.height-j&&U.readPixels(H,K,Z,j,G.convert(at),G.convert(pt),Re)}finally{let Ke=L!==null?P.get(L).__webglFramebuffer:null;ue.bindFramebuffer(U.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(C,H,K,Z,j,Re,Be,Fe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=P.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Be!==void 0&&(He=He[Be]),He)if(H>=0&&H<=C.width-Z&&K>=0&&K<=C.height-j){ue.bindFramebuffer(U.FRAMEBUFFER,He);let Ke=C.textures[Fe],at=Ke.format,pt=Ke.type;if(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Fe),!_e.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Xe),U.bufferData(U.PIXEL_PACK_BUFFER,Re.byteLength,U.STREAM_READ),U.readPixels(H,K,Z,j,G.convert(at),G.convert(pt),0);let At=L!==null?P.get(L).__webglFramebuffer:null;ue.bindFramebuffer(U.FRAMEBUFFER,At);let Gt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await rm(U,Gt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Xe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Re),U.deleteBuffer(Xe),U.deleteSync(Gt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,K=0){let Z=Math.pow(2,-K),j=Math.floor(C.image.width*Z),Re=Math.floor(C.image.height*Z),Be=H!==null?H.x:0,Fe=H!==null?H.y:0;M.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Be,Fe,j,Re),ue.unbindTexture()};let Ir=U.createFramebuffer(),Ys=U.createFramebuffer();this.copyTextureToTexture=function(C,H,K=null,Z=null,j=0,Re=0){let Be,Fe,He,Ke,at,pt,Xe,At,Gt,Ot=C.isCompressedTexture?C.mipmaps[Re]:C.image;if(K!==null)Be=K.max.x-K.min.x,Fe=K.max.y-K.min.y,He=K.isBox3?K.max.z-K.min.z:1,Ke=K.min.x,at=K.min.y,pt=K.isBox3?K.min.z:0;else{let zt=Math.pow(2,-j);Be=Math.floor(Ot.width*zt),Fe=Math.floor(Ot.height*zt),C.isDataArrayTexture?He=Ot.depth:C.isData3DTexture?He=Math.floor(Ot.depth*zt):He=1,Ke=0,at=0,pt=0}Z!==null?(Xe=Z.x,At=Z.y,Gt=Z.z):(Xe=0,At=0,Gt=0);let yt=G.convert(H.format),hn=G.convert(H.type),Oe;H.isData3DTexture?(M.setTexture3D(H,0),Oe=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(M.setTexture2DArray(H,0),Oe=U.TEXTURE_2D_ARRAY):(M.setTexture2D(H,0),Oe=U.TEXTURE_2D),ue.activeTexture(U.TEXTURE0),ue.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),ue.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ue.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let Kt=ue.getParameter(U.UNPACK_ROW_LENGTH),mt=ue.getParameter(U.UNPACK_IMAGE_HEIGHT),Nn=ue.getParameter(U.UNPACK_SKIP_PIXELS),kn=ue.getParameter(U.UNPACK_SKIP_ROWS),Qn=ue.getParameter(U.UNPACK_SKIP_IMAGES);ue.pixelStorei(U.UNPACK_ROW_LENGTH,Ot.width),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ot.height),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,Ke),ue.pixelStorei(U.UNPACK_SKIP_ROWS,at),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,pt);let wi=C.isDataArrayTexture||C.isData3DTexture,Rt=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let zt=P.get(C),Ti=P.get(H),Lt=P.get(zt.__renderTarget),Ai=P.get(Ti.__renderTarget);ue.bindFramebuffer(U.READ_FRAMEBUFFER,Lt.__webglFramebuffer),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ai.__webglFramebuffer);for(let Ei=0;Ei<He;Ei++)wi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,P.get(C).__webglTexture,j,pt+Ei),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,P.get(H).__webglTexture,Re,Gt+Ei)),U.blitFramebuffer(Ke,at,Be,Fe,Xe,At,Be,Fe,U.DEPTH_BUFFER_BIT,U.NEAREST);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||P.has(C)){let zt=P.get(C),Ti=P.get(H);ue.bindFramebuffer(U.READ_FRAMEBUFFER,Ir),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ys);for(let Lt=0;Lt<He;Lt++)wi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.__webglTexture,j,pt+Lt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,zt.__webglTexture,j),Rt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ti.__webglTexture,Re,Gt+Lt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ti.__webglTexture,Re),j!==0?U.blitFramebuffer(Ke,at,Be,Fe,Xe,At,Be,Fe,U.COLOR_BUFFER_BIT,U.NEAREST):Rt?U.copyTexSubImage3D(Oe,Re,Xe,At,Gt+Lt,Ke,at,Be,Fe):U.copyTexSubImage2D(Oe,Re,Xe,At,Ke,at,Be,Fe);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Rt?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Oe,Re,Xe,At,Gt,Be,Fe,He,yt,hn,Ot.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Oe,Re,Xe,At,Gt,Be,Fe,He,yt,Ot.data):U.texSubImage3D(Oe,Re,Xe,At,Gt,Be,Fe,He,yt,hn,Ot):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Re,Xe,At,Be,Fe,yt,hn,Ot.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Re,Xe,At,Ot.width,Ot.height,yt,Ot.data):U.texSubImage2D(U.TEXTURE_2D,Re,Xe,At,Be,Fe,yt,hn,Ot);ue.pixelStorei(U.UNPACK_ROW_LENGTH,Kt),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mt),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,Nn),ue.pixelStorei(U.UNPACK_SKIP_ROWS,kn),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,Qn),Re===0&&H.generateMipmaps&&U.generateMipmap(Oe),ue.unbindTexture()},this.initRenderTarget=function(C){P.get(C).__webglFramebuffer===void 0&&M.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?M.setTextureCube(C,0):C.isData3DTexture?M.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?M.setTexture2DArray(C,0):M.setTexture2D(C,0),ue.unbindTexture()},this.resetState=function(){F=0,O=0,L=null,ue.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};function So(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,c=new tn,l=0;for(let h=0;h<r.length;++h){let d=r[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,d=[];for(let u=0;u<r.length;++u){let f=r[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=r[u].attributes.position.count}c.setIndex(d)}for(let h in s){let d=km(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][u]);let g=km(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function km(r){let e,t,n,i=-1,s=0;for(let l=0;l<r.length;++l){let h=r[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Xt(o,t,n),c=0;for(let l=0;l<r.length;++l){let h=r[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let v=h.getComponent(u,g);a.setComponent(u+d,g,v)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function hd(r,e){if(e===Vu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===yo||e===Ra){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===yo)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function Vm(r){let e=new Map,t=new Map,n=r.clone();return Gm(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Gm(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Gm(r.children[n],e.children[n],t)}var th=class extends Gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new nh(t,vt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new nh(t,vt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Id(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ps.extractUrlBase(e);o=ps.resolveURL(l,this.path)}else o=ps.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new po(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Ym){try{o[vt.KHR_BINARY_GLTF]=new Pd(e)}catch(d){i&&i(d);return}s=JSON.parse(o[vt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Od(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case vt.KHR_MATERIALS_UNLIT:o[d]=new md;break;case vt.KHR_DRACO_MESH_COMPRESSION:o[d]=new Ld(s,this.dracoLoader);break;case vt.KHR_TEXTURE_TRANSFORM:o[d]=new Nd;break;case vt.KHR_MESH_QUANTIZATION:o[d]=new Fd;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function iM(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function sn(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},pd=class{constructor(e){this.parser=e,this.name=vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new je(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Dn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new dr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ur(h),l.distance=d;break;case"spot":l=new hr(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Yi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},md=class{constructor(){this.name=vt.KHR_MATERIALS_UNLIT}getMaterialType(){return an}extendParams(e,t,n){let i=[];e.color=new je(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Dn),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Ut))}return Promise.all(i)}},gd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},xd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return sn(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new lt(s,s)}return Promise.all(i)}},vd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return sn(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},yd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return sn(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},_d=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SHEEN}getMaterialType(e){return sn(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new je(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Dn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ut)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},bd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return sn(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Md=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_VOLUME}getMaterialType(e){return sn(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new je().setRGB(s[0],s[1],s[2],Dn),Promise.all(i)}},Sd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IOR}getMaterialType(e){return sn(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},wd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return sn(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new je().setRGB(s[0],s[1],s[2],Dn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ut)),Promise.all(i)}},Td=class{constructor(e){this.parser=e,this.name=vt.EXT_MATERIALS_BUMP}getMaterialType(e){return sn(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Ad=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return sn(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Ed=class{constructor(e){this.parser=e,this.name=vt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Cd=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Rd=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},nh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}},Id=class{constructor(e){this.name=vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==si.TRIANGLES&&l.mode!==si.TRIANGLE_STRIP&&l.mode!==si.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(let g of d){let v=new et,p=new V,x=new bn,m=new V(1,1,1),y=new Ui(g.geometry,g.material,u);for(let b=0;b<u;b++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,b),c.SCALE&&m.fromBufferAttribute(c.SCALE,b),y.setMatrixAt(b,v.compose(p,x,m));for(let b in c)if(b==="_COLOR_0"){let T=c[b];y.instanceColor=new Fs(T.array,T.itemSize,T.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);qt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Ym="glTF",Fa=12,Hm={JSON:1313821514,BIN:5130562},Pd=class{constructor(e){this.name=vt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Fa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ym)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Fa,s=new DataView(e,Fa),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===Hm.JSON){let l=new Uint8Array(e,Fa+o,a);this.content=n.decode(l)}else if(c===Hm.BIN){let l=Fa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ld=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let d=Bd[h]||h.toLowerCase();a[d]=o[h]}for(let h in e.attributes){let d=Bd[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],f=wo[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let v=f.attributes[g],p=c[g];p!==void 0&&(v.normalized=p)}d(f)},a,l,Dn,u)})})}},Nd=class{constructor(){this.name=vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Fd=class{constructor(){this.name=vt.KHR_MESH_QUANTIZATION}},ih=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,g=e*l,v=g-l,p=-2*f+3*u,x=f-u,m=1-p,y=x-u+d;for(let b=0;b!==a;b++){let T=o[v+b+a],w=o[v+b+c]*h,I=o[g+b+a],_=o[g+b]*h;s[b]=m*T+y*w+p*I+x*_}return s}},sM=new bn,Dd=class extends ih{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return sM.fromArray(s).normalize().toArray(s),s}},si={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},wo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wm={9728:Qt,9729:en,9984:lc,9985:go,9986:gr,9987:xi},qm={33071:ni,33648:Qr,10497:Ls},ud={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rM={CUBICSPLINE:void 0,LINEAR:or,STEP:rr},dd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function oM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new kt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:pi})),r.DefaultMaterial}function yr(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function aM(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):r.attributes.position;o.push(u)}if(i){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):r.attributes.normal;a.push(u)}if(s){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):r.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function lM(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cM(r){let e,t=r.extensions&&r.extensions[vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+fd(t.attributes):e=r.indices+":"+fd(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+fd(r.targets[n]);return e}function fd(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Ud(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var uM=new et,Od=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new ma(this.options.manager):this.textureLoader=new ya(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new po(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return yr(s,a,i),Yi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[vt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(ps.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=ud[i.type],a=wo[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Xt(l,o,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=ud[i.type],l=wo[i.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,p;if(f&&f!==d){let x=Math.floor(u/f),m="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count,y=t.cache.get(m);y||(v=new l(a,x*f,i.count*f/h),y=new oo(v,f/h),t.cache.add(m,y)),p=new ao(y,c,u%f/h,g)}else a===null?v=new l(i.count*c):v=new l(a,u,i.count*c),p=new Xt(v,c,g);if(i.sparse!==void 0){let x=ud.SCALAR,m=wo[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,T=new m(o[1],y,i.sparse.count*x),w=new l(o[2],b,i.sparse.count*c);a!==null&&(p=new Xt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let I=0,_=T.length;I<_;I++){let S=T[I];if(p.setX(S,w[I*c]),c>=2&&p.setY(S,w[I*c+1]),c>=3&&p.setZ(S,w[I*c+2]),c>=4&&p.setW(S,w[I*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(s.samplers||{})[o.sampler]||{};return h.magFilter=Wm[u.magFilter]||en,h.minFilter=Wm[u.minFilter]||xi,h.wrapS=qm[u.wrapS]||Ls,h.wrapT=qm[u.wrapT]||Ls,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qt&&h.minFilter!==en,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let u=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(u),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(v){let p=new un(v);p.needsUpdate=!0,u(p)}),t.load(ps.resolveURL(d,s.path),g,void 0,f)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),Yi(d,o),d.userData.mimeType=o.mimeType||hM(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[vt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[vt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[vt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new fo,Un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new uo,Un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return kt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[vt.KHR_MATERIALS_UNLIT]){let d=i[vt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,s,t))}else{let d=s.pbrMetallicRoughness||{};if(a.color=new je(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Dn),a.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,Ut)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=nn);let h=s.alphaMode||dd.OPAQUE;if(h===dd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===dd.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==an&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new lt(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==an&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==an){let d=s.emissiveFactor;a.emissive=new je().setRGB(d[0],d[1],d[2],Dn)}return s.emissiveTexture!==void 0&&o!==an&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Ut)),Promise.all(l).then(function(){let d=new o(a);return s.name&&(d.name=s.name),Yi(d,s),t.associations.set(d,{materials:e}),s.extensions&&yr(i,d,s),d})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Xm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=cM(l),d=i[h];if(d)o.push(d.promise);else{let u;l.extensions&&l.extensions[vt.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=Xm(new tn,l,t),i[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?oM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,g=h.length;f<g;f++){let v=h[f],p=o[f],x,m=l[f];if(p.mode===si.TRIANGLES||p.mode===si.TRIANGLE_STRIP||p.mode===si.TRIANGLE_FAN||p.mode===void 0)x=s.isSkinnedMesh===!0?new sa(v,m):new rt(v,m),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),p.mode===si.TRIANGLE_STRIP?x.geometry=hd(x.geometry,Ra):p.mode===si.TRIANGLE_FAN&&(x.geometry=hd(x.geometry,yo));else if(p.mode===si.LINES)x=new oa(v,m);else if(p.mode===si.LINE_STRIP)x=new lr(v,m);else if(p.mode===si.LINE_LOOP)x=new aa(v,m);else if(p.mode===si.POINTS)x=new la(v,m);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(x.geometry.morphAttributes).length>0&&lM(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),Yi(x,s),p.extensions&&yr(i,x,p),t.assignFinalMaterial(x),d.push(x)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&yr(i,d[0],s),d[0];let u=new Mt;s.extensions&&yr(i,u,s),t.associations.set(u,{meshes:e});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _n(ut.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ii(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let d=o[l];if(d){a.push(d);let u=new et;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ra(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){let f=i.channels[d],g=i.samplers[f.sampler],v=f.target,p=v.node,x=i.parameters!==void 0?i.parameters[g.input]:g.input,m=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",m)),l.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],g=d[2],v=d[3],p=d[4],x=[];for(let y=0,b=u.length;y<b;y++){let T=u[y],w=f[y],I=g[y],_=v[y],S=p[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,w,I,_,S);if(R)for(let E=0;E<R.length;E++)x.push(R[E])}let m=new pa(s,void 0,x);return Yi(m,i),m})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,uM)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,g=d[0];h.pivot=new V().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new lo:l.length>1?h=new Mt:l.length===1?h=l[0]:h=new qt,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(s.name&&(h.userData.name=s.name,h.name=o),Yi(h,s),s.extensions&&yr(n,h,s),s.matrix!==void 0){let d=new et;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Mt;n.name&&(s.name=i.createUniqueName(n.name)),Yi(s,n),n.extensions&&yr(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,d=c.length;h<d;h++){let u=c[h];u.parent!==null?s.add(Vm(u)):s.add(u)}let l=h=>{let d=new Map;for(let[u,f]of i.associations)(u instanceof Un||u instanceof un)&&d.set(u,f);return h.traverse(u=>{let f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}zs[s.path]===zs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let h;switch(zs[s.path]){case zs.weights:h=zi;break;case zs.rotation:h=ki;break;case zs.translation:case zs.scale:h=Vi;break;default:n.itemSize===1?h=zi:h=Vi;break}let d=i.interpolation!==void 0?rM[i.interpolation]:or,u=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let v=new h(c[f]+"."+zs[s.path],t.array,u,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ud(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ki?Dd:ih;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function dM(r,e,t){let n=e.attributes,i=new dn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new V(c[0],c[1],c[2]),new V(l[0],l[1],l[2])),a.normalized){let h=Ud(wo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new V,c=new V;for(let l=0,h=s.length;l<h;l++){let d=s[l];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){let v=Ud(wo[u.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new Vn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Xm(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(let o in n){let a=Bd[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return xt.workingColorSpace!==Dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),Yi(r,e),dM(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?aM(r,e.targets,t):r})}var Vs=class r{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){let e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){let e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){let t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new A);let t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new A);let n=this.elements,i=e.x,s=e.y,o=e.z;return t.x=n[0]*i+n[1]*s+n[2]*o,t.y=n[3]*i+n[4]*s+n[5]*o,t.z=n[6]*i+n[7]*s+n[8]*o,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(e,t){t===void 0&&(t=new r);let n=this.elements,i=e.elements,s=t.elements,o=n[0],a=n[1],c=n[2],l=n[3],h=n[4],d=n[5],u=n[6],f=n[7],g=n[8],v=i[0],p=i[1],x=i[2],m=i[3],y=i[4],b=i[5],T=i[6],w=i[7],I=i[8];return s[0]=o*v+a*m+c*T,s[1]=o*p+a*y+c*w,s[2]=o*x+a*b+c*I,s[3]=l*v+h*m+d*T,s[4]=l*p+h*y+d*w,s[5]=l*x+h*b+d*I,s[6]=u*v+f*m+g*T,s[7]=u*p+f*y+g*w,s[8]=u*x+f*b+g*I,t}scale(e,t){t===void 0&&(t=new r);let n=this.elements,i=t.elements;for(let s=0;s!==3;s++)i[3*s+0]=e.x*n[3*s+0],i[3*s+1]=e.y*n[3*s+1],i[3*s+2]=e.z*n[3*s+2];return t}solve(e,t){t===void 0&&(t=new A);let n=3,i=4,s=[],o,a;for(o=0;o<n*i;o++)s.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)s[o+i*a]=this.elements[o+3*a];s[3]=e.x,s[7]=e.y,s[11]=e.z;let c=3,l=c,h,d=4,u;do{if(o=l-c,s[o+i*o]===0){for(a=o+1;a<l;a++)if(s[o+i*a]!==0){h=d;do u=d-h,s[u+i*o]+=s[u+i*a];while(--h);break}}if(s[o+i*o]!==0)for(a=o+1;a<l;a++){let f=s[o+i*a]/s[o+i*o];h=d;do u=d-h,s[u+i*a]=u<=o?0:s[u+i*a]-s[u+i*o]*f;while(--h)}}while(--c);if(t.z=s[2*i+3]/s[2*i+2],t.y=(s[1*i+3]-s[1*i+2]*t.z)/s[1*i+1],t.x=(s[0*i+3]-s[0*i+2]*t.z-s[0*i+1]*t.y)/s[0*i+0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,n){if(n===void 0)return this.elements[t+3*e];this.elements[t+3*e]=n}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e="";for(let n=0;n<9;n++)e+=this.elements[n]+",";return e}reverse(e){e===void 0&&(e=new r);let t=3,n=6,i=fM,s,o;for(s=0;s<3;s++)for(o=0;o<3;o++)i[s+n*o]=this.elements[s+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,c=a,l,h=n,d;do{if(s=c-a,i[s+n*s]===0){for(o=s+1;o<c;o++)if(i[s+n*o]!==0){l=h;do d=h-l,i[d+n*s]+=i[d+n*o];while(--l);break}}if(i[s+n*s]!==0)for(o=s+1;o<c;o++){let u=i[s+n*o]/i[s+n*s];l=h;do d=h-l,i[d+n*o]=d<=s?0:i[d+n*o]-i[d+n*s]*u;while(--l)}}while(--a);s=2;do{o=s-1;do{let u=i[s+n*o]/i[s+n*s];l=n;do d=n-l,i[d+n*o]=i[d+n*o]-i[d+n*s]*u;while(--l)}while(o--)}while(--s);s=2;do{let u=1/i[s+n*s];l=n;do d=n-l,i[d+n*s]=i[d+n*s]*u;while(--l)}while(s--);s=2;do{o=2;do{if(d=i[t+o+n*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;e.e(s,o,d)}while(o--)}while(s--);return e}setRotationFromQuaternion(e){let t=e.x,n=e.y,i=e.z,s=e.w,o=t+t,a=n+n,c=i+i,l=t*o,h=t*a,d=t*c,u=n*a,f=n*c,g=i*c,v=s*o,p=s*a,x=s*c,m=this.elements;return m[0]=1-(u+g),m[1]=h-x,m[2]=d+p,m[3]=h+x,m[4]=1-(l+g),m[5]=f-v,m[6]=d-p,m[7]=f+v,m[8]=1-(l+u),this}transpose(e){e===void 0&&(e=new r);let t=this.elements,n=e.elements,i;return n[0]=t[0],n[4]=t[4],n[8]=t[8],i=t[1],n[1]=t[3],n[3]=i,i=t[2],n[2]=t[6],n[6]=i,i=t[5],n[5]=t[7],n[7]=i,e}},fM=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],A=class r{constructor(e,t,n){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),this.x=e,this.y=t,this.z=n}cross(e,t){t===void 0&&(t=new r);let n=e.x,i=e.y,s=e.z,o=this.x,a=this.y,c=this.z;return t.x=a*s-c*i,t.y=c*n-o*s,t.z=o*i-a*n,t}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(e,t){if(t)t.x=e.x+this.x,t.y=e.y+this.y,t.z=e.z+this.z;else return new r(this.x+e.x,this.y+e.y,this.z+e.z)}vsub(e,t){if(t)t.x=this.x-e.x,t.y=this.y-e.y,t.z=this.z-e.z;else return new r(this.x-e.x,this.y-e.y,this.z-e.z)}crossmat(){return new Vs([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let e=this.x,t=this.y,n=this.z,i=Math.sqrt(e*e+t*t+n*n);if(i>0){let s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(e){e===void 0&&(e=new r);let t=this.x,n=this.y,i=this.z,s=Math.sqrt(t*t+n*n+i*i);return s>0?(s=1/s,e.x=t*s,e.y=n*s,e.z=i*s):(e.x=1,e.y=0,e.z=0),e}length(){let e=this.x,t=this.y,n=this.z;return Math.sqrt(e*e+t*t+n*n)}lengthSquared(){return this.dot(this)}distanceTo(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z;return Math.sqrt((s-t)*(s-t)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z;return(s-t)*(s-t)+(o-n)*(o-n)+(a-i)*(a-i)}scale(e,t){t===void 0&&(t=new r);let n=this.x,i=this.y,s=this.z;return t.x=e*n,t.y=e*i,t.z=e*s,t}vmul(e,t){return t===void 0&&(t=new r),t.x=e.x*this.x,t.y=e.y*this.y,t.z=e.z*this.z,t}addScaledVector(e,t,n){return n===void 0&&(n=new r),n.x=this.x+e*t.x,n.y=this.y+e*t.y,n.z=this.z+e*t.z,n}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(e){return e===void 0&&(e=new r),e.x=-this.x,e.y=-this.y,e.z=-this.z,e}tangents(e,t){let n=this.length();if(n>0){let i=pM,s=1/n;i.set(this.x*s,this.y*s,this.z*s);let o=mM;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,e)):(o.set(0,1,0),i.cross(o,e)),i.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,n){let i=this.x,s=this.y,o=this.z;n.x=i+(e.x-i)*t,n.y=s+(e.y-s)*t,n.z=o+(e.z-o)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate(jm),jm.almostEquals(e,t)}clone(){return new r(this.x,this.y,this.z)}};A.ZERO=new A(0,0,0);A.UNIT_X=new A(1,0,0);A.UNIT_Y=new A(0,1,0);A.UNIT_Z=new A(0,0,1);var pM=new A,mM=new A,jm=new A,Jn=class r{constructor(e){e===void 0&&(e={}),this.lowerBound=new A,this.upperBound=new A,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,n,i){let s=this.lowerBound,o=this.upperBound,a=n;s.copy(e[0]),a&&a.vmult(s,s),o.copy(s);for(let c=1;c<e.length;c++){let l=e[c];a&&(a.vmult(l,Zm),l=Zm),l.x>o.x&&(o.x=l.x),l.x<s.x&&(s.x=l.x),l.y>o.y&&(o.y=l.y),l.y<s.y&&(s.y=l.y),l.z>o.z&&(o.z=l.z),l.z<s.z&&(s.z=l.z)}return t&&(t.vadd(s,s),t.vadd(o,o)),i&&(s.x-=i,s.y-=i,s.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new r().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){let t=this.lowerBound,n=this.upperBound,i=e.lowerBound,s=e.upperBound,o=i.x<=n.x&&n.x<=s.x||t.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||t.y<=s.y&&s.y<=n.y,c=i.z<=n.z&&n.z<=s.z||t.z<=s.z&&s.z<=n.z;return o&&a&&c}volume(){let e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){let t=this.lowerBound,n=this.upperBound,i=e.lowerBound,s=e.upperBound;return t.x<=i.x&&n.x>=s.x&&t.y<=i.y&&n.y>=s.y&&t.z<=i.z&&n.z>=s.z}getCorners(e,t,n,i,s,o,a,c){let l=this.lowerBound,h=this.upperBound;e.copy(l),t.set(h.x,l.y,l.z),n.set(h.x,h.y,l.z),i.set(l.x,h.y,h.z),s.set(h.x,l.y,h.z),o.set(l.x,h.y,l.z),a.set(l.x,l.y,h.z),c.copy(h)}toLocalFrame(e,t){let n=Km,i=n[0],s=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],d=n[7];this.getCorners(i,s,o,a,c,l,h,d);for(let u=0;u!==8;u++){let f=n[u];e.pointToLocal(f,f)}return t.setFromPoints(n)}toWorldFrame(e,t){let n=Km,i=n[0],s=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],d=n[7];this.getCorners(i,s,o,a,c,l,h,d);for(let u=0;u!==8;u++){let f=n[u];e.pointToWorld(f,f)}return t.setFromPoints(n)}overlapsRay(e){let{direction:t,from:n}=e,i=1/t.x,s=1/t.y,o=1/t.z,a=(this.lowerBound.x-n.x)*i,c=(this.upperBound.x-n.x)*i,l=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,d=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,c),Math.min(l,h)),Math.min(d,u)),g=Math.min(Math.min(Math.max(a,c),Math.max(l,h)),Math.max(d,u));return!(g<0||f>g)}},Zm=new A,Km=[new A,new A,new A,new A,new A,new A,new A,new A],ch=class{constructor(){this.matrix=[]}get(e,t){let{index:n}=e,{index:i}=t;if(i>n){let s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(e,t,n){let{index:i}=e,{index:s}=t;if(s>i){let o=s;s=i,i=o}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}},hh=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[e]!==void 0&&n[e].includes(t))}hasAnyEventListener(e){return this._listeners===void 0?!1:this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;let n=this._listeners;if(n[e]===void 0)return this;let i=n[e].indexOf(t);return i!==-1&&n[e].splice(i,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;let n=this._listeners[e.type];if(n!==void 0){e.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,e)}return this}},zn=class r{constructor(e,t,n,i){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=e,this.y=t,this.z=n,this.w=i}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){let n=Math.sin(t*.5);return this.x=e.x*n,this.y=e.y*n,this.z=e.z*n,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new A),this.normalize();let t=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/n,e.y=this.y/n,e.z=this.z/n),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){let n=gM,i=xM;e.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=e.cross(t);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(e,t){t===void 0&&(t=new r);let n=this.x,i=this.y,s=this.z,o=this.w,a=e.x,c=e.y,l=e.z,h=e.w;return t.x=n*h+o*a+i*l-s*c,t.y=i*h+o*c+s*a-n*l,t.z=s*h+o*l+n*c-i*a,t.w=o*h-n*a-i*c-s*l,t}inverse(e){e===void 0&&(e=new r);let t=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(e);let o=1/(t*t+n*n+i*i+s*s);return e.x*=o,e.y*=o,e.z*=o,e.w*=o,e}conjugate(e){return e===void 0&&(e=new r),e.x=-this.x,e.y=-this.y,e.z=-this.z,e.w=this.w,e}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){let e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new A);let n=e.x,i=e.y,s=e.z,o=this.x,a=this.y,c=this.z,l=this.w,h=l*n+a*s-c*i,d=l*i+c*n-o*s,u=l*s+o*i-a*n,f=-o*n-a*i-c*s;return t.x=h*l+f*-o+d*-c-u*-a,t.y=d*l+f*-a+u*-o-h*-c,t.z=u*l+f*-c+h*-a-d*-o,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t="YZX");let n,i,s,o=this.x,a=this.y,c=this.z,l=this.w;switch(t){case"YZX":let h=o*a+c*l;if(h>.499&&(n=2*Math.atan2(o,l),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(o,l),i=-Math.PI/2,s=0),n===void 0){let d=o*o,u=a*a,f=c*c;n=Math.atan2(2*a*l-2*o*c,1-2*u-2*f),i=Math.asin(2*h),s=Math.atan2(2*o*l-2*a*c,1-2*d-2*f)}break;default:throw new Error(`Euler order ${t} not supported yet.`)}e.y=n,e.z=i,e.x=s}setFromEuler(e,t,n,i){i===void 0&&(i="XYZ");let s=Math.cos(e/2),o=Math.cos(t/2),a=Math.cos(n/2),c=Math.sin(e/2),l=Math.sin(t/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=c*o*a+s*l*h,this.y=s*l*a-c*o*h,this.z=s*o*h+c*l*a,this.w=s*o*a-c*l*h):i==="YXZ"?(this.x=c*o*a+s*l*h,this.y=s*l*a-c*o*h,this.z=s*o*h-c*l*a,this.w=s*o*a+c*l*h):i==="ZXY"?(this.x=c*o*a-s*l*h,this.y=s*l*a+c*o*h,this.z=s*o*h+c*l*a,this.w=s*o*a-c*l*h):i==="ZYX"?(this.x=c*o*a-s*l*h,this.y=s*l*a+c*o*h,this.z=s*o*h-c*l*a,this.w=s*o*a+c*l*h):i==="YZX"?(this.x=c*o*a+s*l*h,this.y=s*l*a+c*o*h,this.z=s*o*h-c*l*a,this.w=s*o*a-c*l*h):i==="XZY"&&(this.x=c*o*a-s*l*h,this.y=s*l*a-c*o*h,this.z=s*o*h+c*l*a,this.w=s*o*a+c*l*h),this}clone(){return new r(this.x,this.y,this.z,this.w)}slerp(e,t,n){n===void 0&&(n=new r);let i=this.x,s=this.y,o=this.z,a=this.w,c=e.x,l=e.y,h=e.z,d=e.w,u,f,g,v,p;return f=i*c+s*l+o*h+a*d,f<0&&(f=-f,c=-c,l=-l,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),g=Math.sin(u),v=Math.sin((1-t)*u)/g,p=Math.sin(t*u)/g):(v=1-t,p=t),n.x=v*i+p*c,n.y=v*s+p*l,n.z=v*o+p*h,n.w=v*a+p*d,n}integrate(e,t,n,i){i===void 0&&(i=new r);let s=e.x*n.x,o=e.y*n.y,a=e.z*n.z,c=this.x,l=this.y,h=this.z,d=this.w,u=t*.5;return i.x+=u*(s*d+o*h-a*l),i.y+=u*(o*d+a*c-s*h),i.z+=u*(a*d+s*l-o*c),i.w+=u*(-s*c-o*l-a*h),i}},gM=new A,xM=new A,vM={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Ze=class r{constructor(e){e===void 0&&(e={}),this.id=r.idCounter++,this.type=e.type||0,this.boundingSphereRadius=0,this.collisionResponse=e.collisionResponse?e.collisionResponse:!0,this.collisionFilterGroup=e.collisionFilterGroup!==void 0?e.collisionFilterGroup:1,this.collisionFilterMask=e.collisionFilterMask!==void 0?e.collisionFilterMask:-1,this.material=e.material?e.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Ze.idCounter=0;Ze.types=vM;var Pt=class r{constructor(e){e===void 0&&(e={}),this.position=new A,this.quaternion=new zn,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(e,t){return r.pointToLocalFrame(this.position,this.quaternion,e,t)}pointToWorld(e,t){return r.pointToWorldFrame(this.position,this.quaternion,e,t)}vectorToWorldFrame(e,t){return t===void 0&&(t=new A),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,n,i){return i===void 0&&(i=new A),n.vsub(e,i),t.conjugate($m),$m.vmult(i,i),i}static pointToWorldFrame(e,t,n,i){return i===void 0&&(i=new A),t.vmult(n,i),i.vadd(e,i),i}static vectorToWorldFrame(e,t,n){return n===void 0&&(n=new A),e.vmult(t,n),n}static vectorToLocalFrame(e,t,n,i){return i===void 0&&(i=new A),t.w*=-1,t.vmult(n,i),t.w*=-1,i}},$m=new zn,uh=class r extends Ze{constructor(e){e===void 0&&(e={});let{vertices:t=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:o}=e;super({type:Ze.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let e=this.faces,t=this.vertices,n=this.uniqueEdges;n.length=0;let i=new A;for(let s=0;s!==e.length;s++){let o=e[s],a=o.length;for(let c=0;c!==a;c++){let l=(c+1)%a;t[o[c]].vsub(t[o[l]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let i=0;i<this.faces[e].length;i++)if(!this.vertices[this.faces[e][i]])throw new Error(`Vertex ${this.faces[e][i]} not found!`);let t=this.faceNormals[e]||new A;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;let n=this.vertices[this.faces[e][0]];if(t.dot(n)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[e].length;i++)console.warn(`.vertices[${this.faces[e][i]}] = Vec3(${this.vertices[this.faces[e][i]].toString()})`)}}}getFaceNormal(e,t){let n=this.faces[e],i=this.vertices[n[0]],s=this.vertices[n[1]],o=this.vertices[n[2]];r.computeNormal(i,s,o,t)}static computeNormal(e,t,n,i){let s=new A,o=new A;t.vsub(e,o),n.vsub(t,s),s.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(e,t,n,i,s,o,a,c,l){let h=new A,d=-1,u=-Number.MAX_VALUE;for(let g=0;g<n.faces.length;g++){h.copy(n.faceNormals[g]),s.vmult(h,h);let v=h.dot(o);v>u&&(u=v,d=g)}let f=[];for(let g=0;g<n.faces[d].length;g++){let v=n.vertices[n.faces[d][g]],p=new A;p.copy(v),s.vmult(p,p),i.vadd(p,p),f.push(p)}d>=0&&this.clipFaceAgainstHull(o,e,t,f,a,c,l)}findSeparatingAxis(e,t,n,i,s,o,a,c){let l=new A,h=new A,d=new A,u=new A,f=new A,g=new A,v=Number.MAX_VALUE,p=this;if(p.uniqueAxes)for(let x=0;x!==p.uniqueAxes.length;x++){n.vmult(p.uniqueAxes[x],l);let m=p.testSepAxis(l,e,t,n,i,s);if(m===!1)return!1;m<v&&(v=m,o.copy(l))}else{let x=a?a.length:p.faces.length;for(let m=0;m<x;m++){let y=a?a[m]:m;l.copy(p.faceNormals[y]),n.vmult(l,l);let b=p.testSepAxis(l,e,t,n,i,s);if(b===!1)return!1;b<v&&(v=b,o.copy(l))}}if(e.uniqueAxes)for(let x=0;x!==e.uniqueAxes.length;x++){s.vmult(e.uniqueAxes[x],h);let m=p.testSepAxis(h,e,t,n,i,s);if(m===!1)return!1;m<v&&(v=m,o.copy(h))}else{let x=c?c.length:e.faces.length;for(let m=0;m<x;m++){let y=c?c[m]:m;h.copy(e.faceNormals[y]),s.vmult(h,h);let b=p.testSepAxis(h,e,t,n,i,s);if(b===!1)return!1;b<v&&(v=b,o.copy(h))}}for(let x=0;x!==p.uniqueEdges.length;x++){n.vmult(p.uniqueEdges[x],u);for(let m=0;m!==e.uniqueEdges.length;m++)if(s.vmult(e.uniqueEdges[m],f),u.cross(f,g),!g.almostZero()){g.normalize();let y=p.testSepAxis(g,e,t,n,i,s);if(y===!1)return!1;y<v&&(v=y,o.copy(g))}}return i.vsub(t,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(e,t,n,i,s,o){let a=this;r.project(a,e,n,i,zd),r.project(t,e,s,o,kd);let c=zd[0],l=zd[1],h=kd[0],d=kd[1];if(c<d||h<l)return!1;let u=c-d,f=h-l;return u<f?u:f}calculateLocalInertia(e,t){let n=new A,i=new A;this.computeLocalAABB(i,n);let s=n.x-i.x,o=n.y-i.y,a=n.z-i.z;t.x=1/12*e*(2*o*2*o+2*a*2*a),t.y=1/12*e*(2*s*2*s+2*a*2*a),t.z=1/12*e*(2*o*2*o+2*s*2*s)}getPlaneConstantOfFace(e){let t=this.faces[e],n=this.faceNormals[e],i=this.vertices[t[0]];return-n.dot(i)}clipFaceAgainstHull(e,t,n,i,s,o,a){let c=new A,l=new A,h=new A,d=new A,u=new A,f=new A,g=new A,v=new A,p=this,x=[],m=i,y=x,b=-1,T=Number.MAX_VALUE;for(let R=0;R<p.faces.length;R++){c.copy(p.faceNormals[R]),n.vmult(c,c);let E=c.dot(e);E<T&&(T=E,b=R)}if(b<0)return;let w=p.faces[b];w.connectedFaces=[];for(let R=0;R<p.faces.length;R++)for(let E=0;E<p.faces[R].length;E++)w.indexOf(p.faces[R][E])!==-1&&R!==b&&w.connectedFaces.indexOf(R)===-1&&w.connectedFaces.push(R);let I=w.length;for(let R=0;R<I;R++){let E=p.vertices[w[R]],N=p.vertices[w[(R+1)%I]];E.vsub(N,l),h.copy(l),n.vmult(h,h),t.vadd(h,h),d.copy(this.faceNormals[b]),n.vmult(d,d),t.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(E),n.vmult(f,f),t.vadd(f,f);let F=w.connectedFaces[R];g.copy(this.faceNormals[F]);let O=this.getPlaneConstantOfFace(F);v.copy(g),n.vmult(v,v);let L=O-v.dot(t);for(this.clipFaceAgainstPlane(m,y,v,L);m.length;)m.shift();for(;y.length;)m.push(y.shift())}g.copy(this.faceNormals[b]);let _=this.getPlaneConstantOfFace(b);v.copy(g),n.vmult(v,v);let S=_-v.dot(t);for(let R=0;R<m.length;R++){let E=v.dot(m[R])+S;if(E<=s&&(console.log(`clamped: depth=${E} to minDist=${s}`),E=s),E<=o){let N=m[R];if(E<=1e-6){let F={point:N,normal:v,depth:E};a.push(F)}}}}clipFaceAgainstPlane(e,t,n,i){let s,o,a=e.length;if(a<2)return t;let c=e[e.length-1],l=e[0];s=n.dot(c)+i;for(let h=0;h<a;h++){if(l=e[h],o=n.dot(l)+i,s<0)if(o<0){let d=new A;d.copy(l),t.push(d)}else{let d=new A;c.lerp(l,s/(s-o),d),t.push(d)}else if(o<0){let d=new A;c.lerp(l,s/(s-o),d),t.push(d),t.push(l)}c=l,s=o}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new A);let n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)t.vmult(n[s],i[s]),e.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){let n=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let s=n[i];s.x<e.x?e.x=s.x:s.x>t.x&&(t.x=s.x),s.y<e.y?e.y=s.y:s.y>t.y&&(t.y=s.y),s.z<e.z?e.z=s.z:s.z>t.z&&(t.z=s.z)}}computeWorldFaceNormals(e){let t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new A);let n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==t;s++)e.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0,t=this.vertices;for(let n=0;n!==t.length;n++){let i=t[n].lengthSquared();i>e&&(e=i)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,n,i){let s=this.vertices,o,a,c,l,h,d,u=new A;for(let f=0;f<s.length;f++){u.copy(s[f]),t.vmult(u,u),e.vadd(u,u);let g=u;(o===void 0||g.x<o)&&(o=g.x),(l===void 0||g.x>l)&&(l=g.x),(a===void 0||g.y<a)&&(a=g.y),(h===void 0||g.y>h)&&(h=g.y),(c===void 0||g.z<c)&&(c=g.z),(d===void 0||g.z>d)&&(d=g.z)}n.set(o,a,c),i.set(l,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new A);let t=this.vertices;for(let n=0;n<t.length;n++)e.vadd(t[n],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){let n=this.vertices.length,i=this.vertices;if(t){for(let s=0;s<n;s++){let o=i[s];t.vmult(o,o)}for(let s=0;s<this.faceNormals.length;s++){let o=this.faceNormals[s];t.vmult(o,o)}}if(e)for(let s=0;s<n;s++){let o=i[s];o.vadd(e,o)}}pointIsInside(e){let t=this.vertices,n=this.faces,i=this.faceNormals,s=null,o=new A;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let c=i[a],l=t[n[a][0]],h=new A;e.vsub(l,h);let d=c.dot(h),u=new A;o.vsub(l,u);let f=c.dot(u);if(d<0&&f>0||d>0&&f<0)return!1}return s?1:-1}static project(e,t,n,i,s){let o=e.vertices.length,a=_M,c=0,l=0,h=bM,d=e.vertices;h.setZero(),Pt.vectorToLocalFrame(n,i,t,a),Pt.pointToLocalFrame(n,i,h,h);let u=h.dot(a);l=c=d[0].dot(a);for(let f=1;f<o;f++){let g=d[f].dot(a);g>c&&(c=g),g<l&&(l=g)}if(l-=u,c-=u,l>c){let f=l;l=c,c=f}s[0]=c,s[1]=l}},zd=[],kd=[],yM=new A,_M=new A,bM=new A,$i=class r extends Ze{constructor(e){super({type:Ze.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let e=this.halfExtents.x,t=this.halfExtents.y,n=this.halfExtents.z,i=A,s=[new i(-e,-t,-n),new i(e,-t,-n),new i(e,t,-n),new i(-e,t,-n),new i(-e,-t,n),new i(e,-t,n),new i(e,t,n),new i(-e,t,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],c=new uh({vertices:s,faces:o,axes:a});this.convexPolyhedronRepresentation=c,c.material=this.material}calculateLocalInertia(e,t){return t===void 0&&(t=new A),r.calculateInertia(this.halfExtents,e,t),t}static calculateInertia(e,t,n){let i=e;n.x=1/12*t*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*t*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*t*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(e,t){let n=e,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),t!==void 0)for(let s=0;s!==n.length;s++)t.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,n){let i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<s.length;o++)ks.set(s[o][0],s[o][1],s[o][2]),t.vmult(ks,ks),e.vadd(ks,ks),n(ks.x,ks.y,ks.z)}calculateWorldAABB(e,t,n,i){let s=this.halfExtents;ji[0].set(s.x,s.y,s.z),ji[1].set(-s.x,s.y,s.z),ji[2].set(-s.x,-s.y,s.z),ji[3].set(-s.x,-s.y,-s.z),ji[4].set(s.x,-s.y,-s.z),ji[5].set(s.x,s.y,-s.z),ji[6].set(-s.x,s.y,-s.z),ji[7].set(s.x,-s.y,s.z);let o=ji[0];t.vmult(o,o),e.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let c=ji[a];t.vmult(c,c),e.vadd(c,c);let l=c.x,h=c.y,d=c.z;l>i.x&&(i.x=l),h>i.y&&(i.y=h),d>i.z&&(i.z=d),l<n.x&&(n.x=l),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}},ks=new A,ji=[new A,new A,new A,new A,new A,new A,new A,new A],ef={DYNAMIC:1,STATIC:2,KINEMATIC:4},tf={AWAKE:0,SLEEPY:1,SLEEPING:2},ot=class r extends hh{constructor(e){e===void 0&&(e={}),super(),this.id=r.idCounter++,this.index=-1,this.world=null,this.vlambda=new A,this.collisionFilterGroup=typeof e.collisionFilterGroup=="number"?e.collisionFilterGroup:1,this.collisionFilterMask=typeof e.collisionFilterMask=="number"?e.collisionFilterMask:-1,this.collisionResponse=typeof e.collisionResponse=="boolean"?e.collisionResponse:!0,this.position=new A,this.previousPosition=new A,this.interpolatedPosition=new A,this.initPosition=new A,e.position&&(this.position.copy(e.position),this.previousPosition.copy(e.position),this.interpolatedPosition.copy(e.position),this.initPosition.copy(e.position)),this.velocity=new A,e.velocity&&this.velocity.copy(e.velocity),this.initVelocity=new A,this.force=new A;let t=typeof e.mass=="number"?e.mass:0;this.mass=t,this.invMass=t>0?1/t:0,this.material=e.material||null,this.linearDamping=typeof e.linearDamping=="number"?e.linearDamping:.01,this.type=t<=0?r.STATIC:r.DYNAMIC,typeof e.type==typeof r.STATIC&&(this.type=e.type),this.allowSleep=typeof e.allowSleep<"u"?e.allowSleep:!0,this.sleepState=r.AWAKE,this.sleepSpeedLimit=typeof e.sleepSpeedLimit<"u"?e.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof e.sleepTimeLimit<"u"?e.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new A,this.quaternion=new zn,this.initQuaternion=new zn,this.previousQuaternion=new zn,this.interpolatedQuaternion=new zn,e.quaternion&&(this.quaternion.copy(e.quaternion),this.initQuaternion.copy(e.quaternion),this.previousQuaternion.copy(e.quaternion),this.interpolatedQuaternion.copy(e.quaternion)),this.angularVelocity=new A,e.angularVelocity&&this.angularVelocity.copy(e.angularVelocity),this.initAngularVelocity=new A,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new A,this.invInertia=new A,this.invInertiaWorld=new Vs,this.invMassSolve=0,this.invInertiaSolve=new A,this.invInertiaWorldSolve=new Vs,this.fixedRotation=typeof e.fixedRotation<"u"?e.fixedRotation:!1,this.angularDamping=typeof e.angularDamping<"u"?e.angularDamping:.01,this.linearFactor=new A(1,1,1),e.linearFactor&&this.linearFactor.copy(e.linearFactor),this.angularFactor=new A(1,1,1),e.angularFactor&&this.angularFactor.copy(e.angularFactor),this.aabb=new Jn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new A,this.isTrigger=!!e.isTrigger,e.shape&&this.addShape(e.shape),this.updateMassProperties()}wakeUp(){let e=this.sleepState;this.sleepState=r.AWAKE,this.wakeUpAfterNarrowphase=!1,e===r.SLEEPING&&this.dispatchEvent(r.wakeupEvent)}sleep(){this.sleepState=r.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(e){if(this.allowSleep){let t=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;t===r.AWAKE&&n<i?(this.sleepState=r.SLEEPY,this.timeLastSleepy=e,this.dispatchEvent(r.sleepyEvent)):t===r.SLEEPY&&n>i?this.wakeUp():t===r.SLEEPY&&e-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(r.sleepEvent))}}updateSolveMassProperties(){this.sleepState===r.SLEEPING||this.type===r.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new A),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new A),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new A),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new A),this.quaternion.vmult(e,t),t}addShape(e,t,n){let i=new A,s=new zn;return t&&i.copy(t),n&&s.copy(n),this.shapes.push(e),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){let t=this.shapes.indexOf(e);return t===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null,this)}updateBoundingRadius(){let e=this.shapes,t=this.shapeOffsets,n=e.length,i=0;for(let s=0;s!==n;s++){let o=e[s];o.updateBoundingSphereRadius();let a=t[s].length(),c=o.boundingSphereRadius;a+c>i&&(i=a+c)}this.boundingRadius=i}updateAABB(){let e=this.shapes,t=this.shapeOffsets,n=this.shapeOrientations,i=e.length,s=MM,o=SM,a=this.quaternion,c=this.aabb,l=wM;for(let h=0;h!==i;h++){let d=e[h];a.vmult(t[h],s),s.vadd(this.position,s),a.mult(n[h],o),d.calculateWorldAABB(s,o,l.lowerBound,l.upperBound),h===0?c.copy(l):c.extend(l)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){let t=this.invInertia;if(!(t.x===t.y&&t.y===t.z&&!e)){let n=TM,i=AM;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(t,n),n.mmult(i,this.invInertiaWorld)}}applyForce(e,t){if(t===void 0&&(t=new A),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=CM;t.cross(e,n),this.force.vadd(e,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(e,t){if(t===void 0&&(t=new A),this.type!==r.DYNAMIC)return;let n=RM,i=IM;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,i),this.applyForce(n,i)}applyTorque(e){this.type===r.DYNAMIC&&(this.sleepState===r.SLEEPING&&this.wakeUp(),this.torque.vadd(e,this.torque))}applyImpulse(e,t){if(t===void 0&&(t=new A),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=t,i=PM;i.copy(e),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let s=LM;n.cross(e,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(e,t){if(t===void 0&&(t=new A),this.type!==r.DYNAMIC)return;let n=NM,i=FM;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,i),this.applyImpulse(n,i)}updateMassProperties(){let e=DM;this.invMass=this.mass>0?1/this.mass:0;let t=this.inertia,n=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),$i.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!n?1/t.x:0,t.y>0&&!n?1/t.y:0,t.z>0&&!n?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){let n=new A;return e.vsub(this.position,n),this.angularVelocity.cross(n,t),this.velocity.vadd(t,t),t}integrate(e,t,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===r.DYNAMIC||this.type===r.KINEMATIC)||this.sleepState===r.SLEEPING)return;let i=this.velocity,s=this.angularVelocity,o=this.position,a=this.force,c=this.torque,l=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*e;i.x+=a.x*f*u.x,i.y+=a.y*f*u.y,i.z+=a.z*f*u.z;let g=d.elements,v=this.angularFactor,p=c.x*v.x,x=c.y*v.y,m=c.z*v.z;s.x+=e*(g[0]*p+g[1]*x+g[2]*m),s.y+=e*(g[3]*p+g[4]*x+g[5]*m),s.z+=e*(g[6]*p+g[7]*x+g[8]*m),o.x+=i.x*e,o.y+=i.y*e,o.z+=i.z*e,l.integrate(this.angularVelocity,e,this.angularFactor,l),t&&(n?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};ot.idCounter=0;ot.COLLIDE_EVENT_NAME="collide";ot.DYNAMIC=ef.DYNAMIC;ot.STATIC=ef.STATIC;ot.KINEMATIC=ef.KINEMATIC;ot.AWAKE=tf.AWAKE;ot.SLEEPY=tf.SLEEPY;ot.SLEEPING=tf.SLEEPING;ot.wakeupEvent={type:"wakeup"};ot.sleepyEvent={type:"sleepy"};ot.sleepEvent={type:"sleep"};var MM=new A,SM=new zn,wM=new Jn,TM=new Vs,AM=new Vs,EM=new Vs,CM=new A,RM=new A,IM=new A,PM=new A,LM=new A,NM=new A,FM=new A,DM=new A,dh=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(e,t){return!((e.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&e.collisionFilterMask)===0||((e.type&ot.STATIC)!==0||e.sleepState===ot.SLEEPING)&&((t.type&ot.STATIC)!==0||t.sleepState===ot.SLEEPING))}intersectionTest(e,t,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,n,i):this.doBoundingSphereBroadphase(e,t,n,i)}doBoundingSphereBroadphase(e,t,n,i){let s=BM;t.position.vsub(e.position,s);let o=(e.boundingRadius+t.boundingRadius)**2;s.lengthSquared()<o&&(n.push(e),i.push(t))}doBoundingBoxBroadphase(e,t,n,i){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(n.push(e),i.push(t))}makePairsUnique(e,t){let n=UM,i=OM,s=zM,o=e.length;for(let a=0;a!==o;a++)i[a]=e[a],s[a]=t[a];e.length=0,t.length=0;for(let a=0;a!==o;a++){let c=i[a].id,l=s[a].id,h=c<l?`${c},${l}`:`${l},${c}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let c=n.keys.pop(),l=n[c];e.push(i[l]),t.push(s[l]),delete n[c]}}setWorld(e){}static boundingSphereCheck(e,t){let n=new A;e.position.vsub(t.position,n);let i=e.shapes[0],s=t.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(e,t,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},BM=new A;new A;new zn;new A;var UM={keys:[]},OM=[],zM=[];new A;var _E=new A;new A;var qd=class extends dh{constructor(){super()}collisionPairs(e,t,n){let i=e.bodies,s=i.length,o,a;for(let c=0;c!==s;c++)for(let l=0;l!==c;l++)o=i[c],a=i[l],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,t,n)}aabbQuery(e,t,n){n===void 0&&(n=[]);for(let i=0;i<e.bodies.length;i++){let s=e.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(t)&&n.push(s)}return n}},Eo=class{constructor(){this.rayFromWorld=new A,this.rayToWorld=new A,this.hitNormalWorld=new A,this.hitPointWorld=new A,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,n,i,s,o,a){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=o,this.distance=a}},cg,hg,ug,dg,fg,pg,mg,nf={CLOSEST:1,ANY:2,ALL:4};cg=Ze.types.SPHERE;hg=Ze.types.PLANE;ug=Ze.types.BOX;dg=Ze.types.CYLINDER;fg=Ze.types.CONVEXPOLYHEDRON;pg=Ze.types.HEIGHTFIELD;mg=Ze.types.TRIMESH;var ri=class r{get[cg](){return this._intersectSphere}get[hg](){return this._intersectPlane}get[ug](){return this._intersectBox}get[dg](){return this._intersectConvex}get[fg](){return this._intersectConvex}get[pg](){return this._intersectHeightfield}get[mg](){return this._intersectTrimesh}constructor(e,t){e===void 0&&(e=new A),t===void 0&&(t=new A),this.from=e.clone(),this.to=t.clone(),this.direction=new A,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=r.ANY,this.result=new Eo,this.hasHit=!1,this.callback=n=>{}}intersectWorld(e,t){return this.mode=t.mode||r.ANY,this.result=t.result||new Eo,this.skipBackfaces=!!t.skipBackfaces,this.collisionFilterMask=typeof t.collisionFilterMask<"u"?t.collisionFilterMask:-1,this.collisionFilterGroup=typeof t.collisionFilterGroup<"u"?t.collisionFilterGroup:-1,this.checkCollisionResponse=typeof t.checkCollisionResponse<"u"?t.checkCollisionResponse:!0,t.from&&this.from.copy(t.from),t.to&&this.to.copy(t.to),this.callback=t.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Jm),Vd.length=0,e.broadphase.aabbQuery(e,Jm,Vd),this.intersectBodies(Vd),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=kM,s=VM;for(let o=0,a=e.shapes.length;o<a;o++){let c=e.shapes[o];if(!(n&&!c.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[o],s),e.quaternion.vmult(e.shapeOffsets[o],i),i.vadd(e.position,i),this.intersectShape(c,s,i,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let n=0,i=e.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(e[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,n,i){let s=this.from;if(i1(s,this.direction,n)>e.boundingSphereRadius)return;let a=this[e.type];a&&a.call(this,e,t,n,i,e)}_intersectBox(e,t,n,i,s){return this._intersectConvex(e.convexPolyhedronRepresentation,t,n,i,s)}_intersectPlane(e,t,n,i,s){let o=this.from,a=this.to,c=this.direction,l=new A(0,0,1);t.vmult(l,l);let h=new A;o.vsub(n,h);let d=h.dot(l);a.vsub(n,h);let u=h.dot(l);if(d*u>0||o.distanceTo(a)<d)return;let f=l.dot(c);if(Math.abs(f)<this.precision)return;let g=new A,v=new A,p=new A;o.vsub(n,g);let x=-l.dot(g)/f;c.scale(x,v),o.vadd(v,p),this.reportIntersection(l,p,s,i,-1)}getAABB(e){let{lowerBound:t,upperBound:n}=e,i=this.to,s=this.from;t.x=Math.min(i.x,s.x),t.y=Math.min(i.y,s.y),t.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(e,t,n,i,s){e.data,e.elementSize;let o=GM;o.from.copy(this.from),o.to.copy(this.to),Pt.pointToLocalFrame(n,t,o.from,o.from),Pt.pointToLocalFrame(n,t,o.to,o.to),o.updateDirection();let a=HM,c,l,h,d;c=l=0,h=d=e.data.length-1;let u=new Jn;o.getAABB(u),e.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),c=Math.max(c,a[0]),l=Math.max(l,a[1]),e.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=c;f<h;f++)for(let g=l;g<d;g++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(f,g,u),!!u.overlapsRay(o)){if(e.getConvexTrianglePillar(f,g,!1),Pt.pointToWorldFrame(n,t,e.pillarOffset,sh),this._intersectConvex(e.pillarConvex,t,sh,i,s,Qm),this.result.shouldStop)return;e.getConvexTrianglePillar(f,g,!0),Pt.pointToWorldFrame(n,t,e.pillarOffset,sh),this._intersectConvex(e.pillarConvex,t,sh,i,s,Qm)}}}_intersectSphere(e,t,n,i,s){let o=this.from,a=this.to,c=e.radius,l=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-c**2,u=h**2-4*l*d,f=WM,g=qM;if(!(u<0))if(u===0)o.lerp(a,u,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1);else{let v=(-h-Math.sqrt(u))/(2*l),p=(-h+Math.sqrt(u))/(2*l);if(v>=0&&v<=1&&(o.lerp(a,v,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1)),this.result.shouldStop)return;p>=0&&p<=1&&(o.lerp(a,p,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1))}}_intersectConvex(e,t,n,i,s,o){let a=XM,c=eg,l=o&&o.faceList||null,h=e.faces,d=e.vertices,u=e.faceNormals,f=this.direction,g=this.from,v=this.to,p=g.distanceTo(v),x=l?l.length:h.length,m=this.result;for(let y=0;!m.shouldStop&&y<x;y++){let b=l?l[y]:y,T=h[b],w=u[b],I=t,_=n;c.copy(d[T[0]]),I.vmult(c,c),c.vadd(_,c),c.vsub(g,c),I.vmult(w,a);let S=f.dot(a);if(Math.abs(S)<this.precision)continue;let R=a.dot(c)/S;if(!(R<0)){f.scale(R,qn),qn.vadd(g,qn),_i.copy(d[T[0]]),I.vmult(_i,_i),_.vadd(_i,_i);for(let E=1;!m.shouldStop&&E<T.length-1;E++){Zi.copy(d[T[E]]),Ki.copy(d[T[E+1]]),I.vmult(Zi,Zi),I.vmult(Ki,Ki),_.vadd(Zi,Zi),_.vadd(Ki,Ki);let N=qn.distanceTo(g);!(r.pointInTriangle(qn,_i,Zi,Ki)||r.pointInTriangle(qn,Zi,_i,Ki))||N>p||this.reportIntersection(a,qn,s,i,b)}}}}_intersectTrimesh(e,t,n,i,s,o){let a=ZM,c=t1,l=n1,h=eg,d=KM,u=$M,f=JM,g=e1,v=QM,p=e.indices;e.vertices;let x=this.from,m=this.to,y=this.direction;l.position.copy(n),l.quaternion.copy(t),Pt.vectorToLocalFrame(n,t,y,d),Pt.pointToLocalFrame(n,t,x,u),Pt.pointToLocalFrame(n,t,m,f),f.x*=e.scale.x,f.y*=e.scale.y,f.z*=e.scale.z,u.x*=e.scale.x,u.y*=e.scale.y,u.z*=e.scale.z,f.vsub(u,d),d.normalize();let b=u.distanceSquared(f);e.tree.rayQuery(this,l,c);for(let T=0,w=c.length;!this.result.shouldStop&&T!==w;T++){let I=c[T];e.getNormal(I,a),e.getVertex(p[I*3],_i),_i.vsub(u,h);let _=d.dot(a),S=a.dot(h)/_;if(S<0)continue;d.scale(S,qn),qn.vadd(u,qn),e.getVertex(p[I*3+1],Zi),e.getVertex(p[I*3+2],Ki);let R=qn.distanceSquared(u);!(r.pointInTriangle(qn,Zi,_i,Ki)||r.pointInTriangle(qn,_i,Zi,Ki))||R>b||(Pt.vectorToWorldFrame(t,a,v),Pt.pointToWorldFrame(n,t,qn,g),this.reportIntersection(v,g,s,i,I))}c.length=0}reportIntersection(e,t,n,i,s){let o=this.from,a=this.to,c=o.distanceTo(t),l=this.result;if(!(this.skipBackfaces&&e.dot(this.direction)>0))switch(l.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case r.ALL:this.hasHit=!0,l.set(o,a,e,t,n,i,c),l.hasHit=!0,this.callback(l);break;case r.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,a,e,t,n,i,c));break;case r.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,a,e,t,n,i,c),l.shouldStop=!0;break}}static pointInTriangle(e,t,n,i){i.vsub(t,br),n.vsub(t,Da),e.vsub(t,Gd);let s=br.dot(br),o=br.dot(Da),a=br.dot(Gd),c=Da.dot(Da),l=Da.dot(Gd),h,d;return(h=c*a-o*l)>=0&&(d=s*l-o*a)>=0&&h+d<s*c-o*o}};ri.CLOSEST=nf.CLOSEST;ri.ANY=nf.ANY;ri.ALL=nf.ALL;var Jm=new Jn,Vd=[],Da=new A,Gd=new A,kM=new A,VM=new zn,qn=new A,_i=new A,Zi=new A,Ki=new A;new A;new Eo;var Qm={faceList:[0]},sh=new A,GM=new ri,HM=[],WM=new A,qM=new A,XM=new A,YM=new A,jM=new A,eg=new A,ZM=new A,KM=new A,$M=new A,JM=new A,QM=new A,e1=new A;new Jn;var t1=[],n1=new Pt,br=new A,rh=new A;function i1(r,e,t){t.vsub(r,br);let n=br.dot(e);return e.scale(n,rh),rh.vadd(r,rh),t.distanceTo(rh)}var fh=class r extends dh{static checkBounds(e,t,n){let i,s;n===0?(i=e.position.x,s=t.position.x):n===1?(i=e.position.y,s=t.position.y):n===2&&(i=e.position.z,s=t.position.z);let o=e.boundingRadius,a=t.boundingRadius,c=i+o;return s-a<c}static insertionSortX(e){for(let t=1,n=e.length;t<n;t++){let i=e[t],s;for(s=t-1;s>=0&&!(e[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)e[s+1]=e[s];e[s+1]=i}return e}static insertionSortY(e){for(let t=1,n=e.length;t<n;t++){let i=e[t],s;for(s=t-1;s>=0&&!(e[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)e[s+1]=e[s];e[s+1]=i}return e}static insertionSortZ(e){for(let t=1,n=e.length;t<n;t++){let i=e[t],s;for(s=t-1;s>=0&&!(e[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)e[s+1]=e[s];e[s+1]=i}return e}constructor(e){super(),this.axisList=[],this.world=null,this.axisIndex=0;let t=this.axisList;this._addBodyHandler=n=>{t.push(n.body)},this._removeBodyHandler=n=>{let i=t.indexOf(n.body);i!==-1&&t.splice(i,1)},e&&this.setWorld(e)}setWorld(e){this.axisList.length=0;for(let t=0;t<e.bodies.length;t++)this.axisList.push(e.bodies[t]);e.removeEventListener("addBody",this._addBodyHandler),e.removeEventListener("removeBody",this._removeBodyHandler),e.addEventListener("addBody",this._addBodyHandler),e.addEventListener("removeBody",this._removeBodyHandler),this.world=e,this.dirty=!0}collisionPairs(e,t,n){let i=this.axisList,s=i.length,o=this.axisIndex,a,c;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){let l=i[a];for(c=a+1;c<s;c++){let h=i[c];if(this.needBroadphaseCollision(l,h)){if(!r.checkBounds(l,h,o))break;this.intersectionTest(l,h,t,n)}}}}sortList(){let e=this.axisList,t=this.axisIndex,n=e.length;for(let i=0;i!==n;i++){let s=e[i];s.aabbNeedsUpdate&&s.updateAABB()}t===0?r.insertionSortX(e):t===1?r.insertionSortY(e):t===2&&r.insertionSortZ(e)}autoDetectAxis(){let e=0,t=0,n=0,i=0,s=0,o=0,a=this.axisList,c=a.length,l=1/c;for(let f=0;f!==c;f++){let g=a[f],v=g.position.x;e+=v,t+=v*v;let p=g.position.y;n+=p,i+=p*p;let x=g.position.z;s+=x,o+=x*x}let h=t-e*e*l,d=i-n*n*l,u=o-s*s*l;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(e,t,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,s="x";i===1&&(s="y"),i===2&&(s="z");let o=this.axisList;t.lowerBound[s],t.upperBound[s];for(let a=0;a<o.length;a++){let c=o[a];c.aabbNeedsUpdate&&c.updateAABB(),c.aabb.overlaps(t)&&n.push(c)}return n}},ph=class{static defaults(e,t){e===void 0&&(e={});for(let n in t)n in e||(e[n]=t[n]);return e}},Xd=class r{constructor(e,t,n){n===void 0&&(n={}),n=ph.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=e,this.bodyB=t,this.id=r.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(e&&e.wakeUp(),t&&t.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!0}disable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!1}};Xd.idCounter=0;var mh=class{constructor(){this.spatial=new A,this.rotational=new A}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}},za=class r{constructor(e,t,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=r.idCounter++,this.minForce=n,this.maxForce=i,this.bi=e,this.bj=t,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new mh,this.jacobianElementB=new mh,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,n){let i=t,s=e,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*s*(1+4*i))}computeB(e,t,n){let i=this.computeGW(),s=this.computeGq(),o=this.computeGiMf();return-s*e-i*t-o*n}computeGq(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,o=i.position;return e.spatial.dot(s)+t.spatial.dot(o)}computeGW(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,o=i.velocity,a=n.angularVelocity,c=i.angularVelocity;return e.multiplyVectors(s,a)+t.multiplyVectors(o,c)}computeGWlambda(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,o=i.vlambda,a=n.wlambda,c=i.wlambda;return e.multiplyVectors(s,a)+t.multiplyVectors(o,c)}computeGiMf(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,o=n.torque,a=i.force,c=i.torque,l=n.invMassSolve,h=i.invMassSolve;return s.scale(l,tg),a.scale(h,ng),n.invInertiaWorldSolve.vmult(o,ig),i.invInertiaWorldSolve.vmult(c,sg),e.multiplyVectors(tg,ig)+t.multiplyVectors(ng,sg)}computeGiMGt(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,c=i.invInertiaWorldSolve,l=s+o;return a.vmult(e.rotational,oh),l+=oh.dot(e.rotational),c.vmult(t.rotational,oh),l+=oh.dot(t.rotational),l}addToWlambda(e){let t=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,o=s1;i.vlambda.addScaledVector(i.invMassSolve*e,t.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*e,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(t.rotational,o),i.wlambda.addScaledVector(e,o,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,o),s.wlambda.addScaledVector(e,o,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};za.idCounter=0;var tg=new A,ng=new A,ig=new A,sg=new A,oh=new A,s1=new A,Yd=class extends za{constructor(e,t,n){n===void 0&&(n=1e6),super(e,t,0,n),this.restitution=0,this.ri=new A,this.rj=new A,this.ni=new A}computeB(e){let t=this.a,n=this.b,i=this.bi,s=this.bj,o=this.ri,a=this.rj,c=r1,l=o1,h=i.velocity,d=i.angularVelocity;i.force,i.torque;let u=s.velocity,f=s.angularVelocity;s.force,s.torque;let g=a1,v=this.jacobianElementA,p=this.jacobianElementB,x=this.ni;o.cross(x,c),a.cross(x,l),x.negate(v.spatial),c.negate(v.rotational),p.spatial.copy(x),p.rotational.copy(l),g.copy(s.position),g.vadd(a,g),g.vsub(i.position,g),g.vsub(o,g);let m=x.dot(g),y=this.restitution+1,b=y*u.dot(x)-y*h.dot(x)+f.dot(l)-d.dot(c),T=this.computeGiMf();return-m*t-b*n-e*T}getImpactVelocityAlongNormal(){let e=l1,t=c1,n=h1,i=u1,s=d1;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,e),this.bj.getVelocityAtWorldPoint(i,t),e.vsub(t,s),this.ni.dot(s)}},r1=new A,o1=new A,a1=new A,l1=new A,c1=new A,h1=new A,u1=new A,d1=new A;var bE=new A,ME=new A;var SE=new A,wE=new A;new A;new A;var TE=new A,AE=new A;var EE=new A,CE=new A,gh=class extends za{constructor(e,t,n){super(e,t,-n,n),this.ri=new A,this.rj=new A,this.t=new A}computeB(e){this.a;let t=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,s=f1,o=p1,a=this.t;n.cross(a,s),i.cross(a,o);let c=this.jacobianElementA,l=this.jacobianElementB;a.negate(c.spatial),s.negate(c.rotational),l.spatial.copy(a),l.rotational.copy(o);let h=this.computeGW(),d=this.computeGiMf();return-h*t-e*d}},f1=new A,p1=new A,Mr=class r{constructor(e,t,n){n=ph.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=r.idCounter++,this.materials=[e,t],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};Mr.idCounter=0;var Sr=class r{constructor(e){e===void 0&&(e={});let t="";typeof e=="string"&&(t=e,e={}),this.name=t,this.id=r.idCounter++,this.friction=typeof e.friction<"u"?e.friction:-1,this.restitution=typeof e.restitution<"u"?e.restitution:-1}};Sr.idCounter=0;var RE=new A,IE=new A,PE=new A,LE=new A,NE=new A,FE=new A,DE=new A,BE=new A,UE=new A,OE=new A,zE=new A;var kE=new A,VE=new A;new A;new A;new A;var GE=new A,HE=new A,WE=new A;new ri;new A;var qE=new A,XE=new A,YE=[new A(1,0,0),new A(0,1,0),new A(0,0,1)],jE=new A;var ZE=new A,KE=new A,$E=new A;var JE=new A,QE=new A,e2=new A,t2=new A;var n2=new A,i2=new A,s2=new A;var r2=new A,o2=new A;var a2=new A,l2=new A,c2=new A,h2=new A,u2=new A,d2=new A,f2=new A,ka=class extends uh{constructor(e,t,n,i){if(e===void 0&&(e=1),t===void 0&&(t=1),n===void 0&&(n=1),i===void 0&&(i=8),e<0)throw new Error("The cylinder radiusTop cannot be negative.");if(t<0)throw new Error("The cylinder radiusBottom cannot be negative.");let s=i,o=[],a=[],c=[],l=[],h=[],d=Math.cos,u=Math.sin;o.push(new A(-t*u(0),-n*.5,t*d(0))),l.push(0),o.push(new A(-e*u(0),n*.5,e*d(0))),h.push(1);for(let g=0;g<s;g++){let v=2*Math.PI/s*(g+1),p=2*Math.PI/s*(g+.5);g<s-1?(o.push(new A(-t*u(v),-n*.5,t*d(v))),l.push(2*g+2),o.push(new A(-e*u(v),n*.5,e*d(v))),h.push(2*g+3),c.push([2*g,2*g+1,2*g+3,2*g+2])):c.push([2*g,2*g+1,1,0]),(s%2===1||g<s/2)&&a.push(new A(-u(p),0,d(p)))}c.push(l),a.push(new A(0,1,0));let f=[];for(let g=0;g<h.length;g++)f.push(h[h.length-g-1]);c.push(f),super({vertices:o,faces:c,axes:a}),this.type=Ze.types.CYLINDER,this.radiusTop=e,this.radiusBottom=t,this.height=n,this.numSegments=i}};var p2=new A;var m2=new A,g2=new A,x2=new A,v2=new A,y2=new A,_2=new A,b2=new A,M2=new A,S2=new A;var w2=new A,T2=new Jn;var A2=new A,E2=new Jn,C2=new A,R2=new A,I2=new A,P2=new A,L2=new A,N2=new A,F2=new A,D2=new Jn,B2=new A,U2=new Pt,O2=new Jn,jd=class{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){let t=this.equations,n=t.indexOf(e);n!==-1&&t.splice(n,1)}removeAllEquations(){this.equations.length=0}},Zd=class extends jd{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let n=0,i=this.iterations,s=this.tolerance*this.tolerance,o=this.equations,a=o.length,c=t.bodies,l=c.length,h=e,d,u,f,g,v,p;if(a!==0)for(let b=0;b!==l;b++)c[b].updateSolveMassProperties();let x=g1,m=x1,y=m1;x.length=a,m.length=a,y.length=a;for(let b=0;b!==a;b++){let T=o[b];y[b]=0,m[b]=T.computeB(h),x[b]=1/T.computeC()}if(a!==0){for(let w=0;w!==l;w++){let I=c[w],_=I.vlambda,S=I.wlambda;_.set(0,0,0),S.set(0,0,0)}for(n=0;n!==i;n++){g=0;for(let w=0;w!==a;w++){let I=o[w];d=m[w],u=x[w],p=y[w],v=I.computeGWlambda(),f=u*(d-v-I.eps*p),p+f<I.minForce?f=I.minForce-p:p+f>I.maxForce&&(f=I.maxForce-p),y[w]+=f,g+=f>0?f:-f,I.addToWlambda(f)}if(g*g<s)break}for(let w=0;w!==l;w++){let I=c[w],_=I.velocity,S=I.angularVelocity;I.vlambda.vmul(I.linearFactor,I.vlambda),_.vadd(I.vlambda,_),I.wlambda.vmul(I.angularFactor,I.wlambda),S.vadd(I.wlambda,S)}let b=o.length,T=1/h;for(;b--;)o[b].multiplier=y[b]*T}return n}},m1=[],g1=[],x1=[];var z2=ot.STATIC;var Kd=class{constructor(){this.objects=[],this.type=Object}release(){let e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(e){let t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}},$d=class extends Kd{constructor(){super(...arguments),this.type=A}constructObject(){return new A}},Vt={sphereSphere:Ze.types.SPHERE,spherePlane:Ze.types.SPHERE|Ze.types.PLANE,boxBox:Ze.types.BOX|Ze.types.BOX,sphereBox:Ze.types.SPHERE|Ze.types.BOX,planeBox:Ze.types.PLANE|Ze.types.BOX,convexConvex:Ze.types.CONVEXPOLYHEDRON,sphereConvex:Ze.types.SPHERE|Ze.types.CONVEXPOLYHEDRON,planeConvex:Ze.types.PLANE|Ze.types.CONVEXPOLYHEDRON,boxConvex:Ze.types.BOX|Ze.types.CONVEXPOLYHEDRON,sphereHeightfield:Ze.types.SPHERE|Ze.types.HEIGHTFIELD,boxHeightfield:Ze.types.BOX|Ze.types.HEIGHTFIELD,convexHeightfield:Ze.types.CONVEXPOLYHEDRON|Ze.types.HEIGHTFIELD,sphereParticle:Ze.types.PARTICLE|Ze.types.SPHERE,planeParticle:Ze.types.PLANE|Ze.types.PARTICLE,boxParticle:Ze.types.BOX|Ze.types.PARTICLE,convexParticle:Ze.types.PARTICLE|Ze.types.CONVEXPOLYHEDRON,cylinderCylinder:Ze.types.CYLINDER,sphereCylinder:Ze.types.SPHERE|Ze.types.CYLINDER,planeCylinder:Ze.types.PLANE|Ze.types.CYLINDER,boxCylinder:Ze.types.BOX|Ze.types.CYLINDER,convexCylinder:Ze.types.CONVEXPOLYHEDRON|Ze.types.CYLINDER,heightfieldCylinder:Ze.types.HEIGHTFIELD|Ze.types.CYLINDER,particleCylinder:Ze.types.PARTICLE|Ze.types.CYLINDER,sphereTrimesh:Ze.types.SPHERE|Ze.types.TRIMESH,planeTrimesh:Ze.types.PLANE|Ze.types.TRIMESH},Jd=class{get[Vt.sphereSphere](){return this.sphereSphere}get[Vt.spherePlane](){return this.spherePlane}get[Vt.boxBox](){return this.boxBox}get[Vt.sphereBox](){return this.sphereBox}get[Vt.planeBox](){return this.planeBox}get[Vt.convexConvex](){return this.convexConvex}get[Vt.sphereConvex](){return this.sphereConvex}get[Vt.planeConvex](){return this.planeConvex}get[Vt.boxConvex](){return this.boxConvex}get[Vt.sphereHeightfield](){return this.sphereHeightfield}get[Vt.boxHeightfield](){return this.boxHeightfield}get[Vt.convexHeightfield](){return this.convexHeightfield}get[Vt.sphereParticle](){return this.sphereParticle}get[Vt.planeParticle](){return this.planeParticle}get[Vt.boxParticle](){return this.boxParticle}get[Vt.convexParticle](){return this.convexParticle}get[Vt.cylinderCylinder](){return this.convexConvex}get[Vt.sphereCylinder](){return this.sphereConvex}get[Vt.planeCylinder](){return this.planeConvex}get[Vt.boxCylinder](){return this.boxConvex}get[Vt.convexCylinder](){return this.convexConvex}get[Vt.heightfieldCylinder](){return this.heightfieldCylinder}get[Vt.particleCylinder](){return this.particleCylinder}get[Vt.sphereTrimesh](){return this.sphereTrimesh}get[Vt.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new $d,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,n,i,s,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=e,a.bj=t):a=new Yd(e,t),a.enabled=e.collisionResponse&&t.collisionResponse&&n.collisionResponse&&i.collisionResponse;let c=this.currentContactMaterial;a.restitution=c.restitution,a.setSpookParams(c.contactEquationStiffness,c.contactEquationRelaxation,this.world.dt);let l=n.material||e.material,h=i.material||t.material;return l&&h&&l.restitution>=0&&h.restitution>=0&&(a.restitution=l.restitution*h.restitution),a.si=s||n,a.sj=o||i,a}createFrictionEquationsFromContact(e,t){let n=e.bi,i=e.bj,s=e.si,o=e.sj,a=this.world,c=this.currentContactMaterial,l=c.friction,h=s.material||n.material,d=o.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(l=h.friction*d.friction),l>0){let u=l*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let g=this.frictionEquationPool,v=g.length?g.pop():new gh(n,i,u*f),p=g.length?g.pop():new gh(n,i,u*f);return v.bi=p.bi=n,v.bj=p.bj=i,v.minForce=p.minForce=-u*f,v.maxForce=p.maxForce=u*f,v.ri.copy(e.ri),v.rj.copy(e.rj),p.ri.copy(e.ri),p.rj.copy(e.rj),e.ni.tangents(v.t,p.t),v.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),p.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),v.enabled=p.enabled=e.enabled,t.push(v,p),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];_r.setZero(),To.setZero(),Ao.setZero();let s=t.bi;t.bj;for(let a=0;a!==e;a++)t=this.result[this.result.length-1-a],t.bi!==s?(_r.vadd(t.ni,_r),To.vadd(t.ri,To),Ao.vadd(t.rj,Ao)):(_r.vsub(t.ni,_r),To.vadd(t.rj,To),Ao.vadd(t.ri,Ao));let o=1/e;To.scale(o,n.ri),Ao.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),_r.normalize(),_r.tangents(n.t,i.t)}getContacts(e,t,n,i,s,o,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let c=_1,l=b1,h=v1,d=y1;for(let u=0,f=e.length;u!==f;u++){let g=e[u],v=t[u],p=null;g.material&&v.material&&(p=n.getContactMaterial(g.material,v.material)||null);let x=g.type&ot.KINEMATIC&&v.type&ot.STATIC||g.type&ot.STATIC&&v.type&ot.KINEMATIC||g.type&ot.KINEMATIC&&v.type&ot.KINEMATIC;for(let m=0;m<g.shapes.length;m++){g.quaternion.mult(g.shapeOrientations[m],c),g.quaternion.vmult(g.shapeOffsets[m],h),h.vadd(g.position,h);let y=g.shapes[m];for(let b=0;b<v.shapes.length;b++){v.quaternion.mult(v.shapeOrientations[b],l),v.quaternion.vmult(v.shapeOffsets[b],d),d.vadd(v.position,d);let T=v.shapes[b];if(!(y.collisionFilterMask&T.collisionFilterGroup&&T.collisionFilterMask&y.collisionFilterGroup)||h.distanceTo(d)>y.boundingSphereRadius+T.boundingSphereRadius)continue;let w=null;y.material&&T.material&&(w=n.getContactMaterial(y.material,T.material)||null),this.currentContactMaterial=w||p||n.defaultContactMaterial;let I=y.type|T.type,_=this[I];if(_){let S=!1;y.type<T.type?S=_.call(this,y,T,h,d,c,l,g,v,y,T,x):S=_.call(this,T,y,d,h,l,c,v,g,y,T,x),S&&x&&(n.shapeOverlapKeeper.set(y.id,T.id),n.bodyOverlapKeeper.set(g.id,v.id))}}}}}sphereSphere(e,t,n,i,s,o,a,c,l,h,d){if(d)return n.distanceSquared(i)<(e.radius+t.radius)**2;let u=this.createContactEquation(a,c,e,t,l,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(e.radius,u.ri),u.rj.scale(-t.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(c.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(e,t,n,i,s,o,a,c,l,h,d){let u=this.createContactEquation(a,c,e,t,l,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(e.radius,u.ri),n.vsub(i,ah),u.ni.scale(u.ni.dot(ah),rg),ah.vsub(rg,u.rj),-ah.dot(u.ni)<=e.radius){if(d)return!0;let f=u.ri,g=u.rj;f.vadd(n,f),f.vsub(a.position,f),g.vadd(i,g),g.vsub(c.position,g),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(e,t,n,i,s,o,a,c,l,h,d){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,n,i,s,o,a,c,e,t,d)}sphereBox(e,t,n,i,s,o,a,c,l,h,d){let u=this.v3pool,f=Y1;n.vsub(i,lh),t.getSideNormals(f,o);let g=e.radius,v=!1,p=Z1,x=K1,m=$1,y=null,b=0,T=0,w=0,I=null;for(let D=0,k=f.length;D!==k&&v===!1;D++){let X=W1;X.copy(f[D]);let $=X.length();X.normalize();let se=lh.dot(X);if(se<$+g&&se>0){let ae=q1,te=X1;ae.copy(f[(D+1)%3]),te.copy(f[(D+2)%3]);let Le=ae.length(),Y=te.length();ae.normalize(),te.normalize();let re=lh.dot(ae),B=lh.dot(te);if(re<Le&&re>-Le&&B<Y&&B>-Y){let J=Math.abs(se-$-g);if((I===null||J<I)&&(I=J,T=re,w=B,y=$,p.copy(X),x.copy(ae),m.copy(te),b++,d))return!0}}}if(b){v=!0;let D=this.createContactEquation(a,c,e,t,l,h);p.scale(-g,D.ri),D.ni.copy(p),D.ni.negate(D.ni),p.scale(y,p),x.scale(T,x),p.vadd(x,p),m.scale(w,m),p.vadd(m,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),D.rj.vadd(i,D.rj),D.rj.vsub(c.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}let _=u.get(),S=j1;for(let D=0;D!==2&&!v;D++)for(let k=0;k!==2&&!v;k++)for(let X=0;X!==2&&!v;X++)if(_.set(0,0,0),D?_.vadd(f[0],_):_.vsub(f[0],_),k?_.vadd(f[1],_):_.vsub(f[1],_),X?_.vadd(f[2],_):_.vsub(f[2],_),i.vadd(_,S),S.vsub(n,S),S.lengthSquared()<g*g){if(d)return!0;v=!0;let $=this.createContactEquation(a,c,e,t,l,h);$.ri.copy(S),$.ri.normalize(),$.ni.copy($.ri),$.ri.scale(g,$.ri),$.rj.copy(_),$.ri.vadd(n,$.ri),$.ri.vsub(a.position,$.ri),$.rj.vadd(i,$.rj),$.rj.vsub(c.position,$.rj),this.result.push($),this.createFrictionEquationsFromContact($,this.frictionResult)}u.release(_),_=null;let R=u.get(),E=u.get(),N=u.get(),F=u.get(),O=u.get(),L=f.length;for(let D=0;D!==L&&!v;D++)for(let k=0;k!==L&&!v;k++)if(D%3!==k%3){f[k].cross(f[D],R),R.normalize(),f[D].vadd(f[k],E),N.copy(n),N.vsub(E,N),N.vsub(i,N);let X=N.dot(R);R.scale(X,F);let $=0;for(;$===D%3||$===k%3;)$++;O.copy(n),O.vsub(F,O),O.vsub(E,O),O.vsub(i,O);let se=Math.abs(X),ae=O.length();if(se<f[$].length()&&ae<g){if(d)return!0;v=!0;let te=this.createContactEquation(a,c,e,t,l,h);E.vadd(F,te.rj),te.rj.copy(te.rj),O.negate(te.ni),te.ni.normalize(),te.ri.copy(te.rj),te.ri.vadd(i,te.ri),te.ri.vsub(n,te.ri),te.ri.normalize(),te.ri.scale(g,te.ri),te.ri.vadd(n,te.ri),te.ri.vsub(a.position,te.ri),te.rj.vadd(i,te.rj),te.rj.vsub(c.position,te.rj),this.result.push(te),this.createFrictionEquationsFromContact(te,this.frictionResult)}}u.release(R,E,N,F,O)}planeBox(e,t,n,i,s,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,n,i,s,o,a,c,e,t,d)}convexConvex(e,t,n,i,s,o,a,c,l,h,d,u,f){let g=dS;if(!(n.distanceTo(i)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,n,s,i,o,g,u,f)){let v=[],p=fS;e.clipAgainstHull(n,s,t,i,o,g,-100,100,v);let x=0;for(let m=0;m!==v.length;m++){if(d)return!0;let y=this.createContactEquation(a,c,e,t,l,h),b=y.ri,T=y.rj;g.negate(y.ni),v[m].normal.negate(p),p.scale(v[m].depth,p),v[m].point.vadd(p,b),T.copy(v[m].point),b.vsub(n,b),T.vsub(i,T),b.vadd(n,b),b.vsub(a.position,b),T.vadd(i,T),T.vsub(c.position,T),this.result.push(y),x++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&x&&this.createFrictionFromAverage(x)}}sphereConvex(e,t,n,i,s,o,a,c,l,h,d){let u=this.v3pool;n.vsub(i,J1);let f=t.faceNormals,g=t.faces,v=t.vertices,p=e.radius,x=!1;for(let m=0;m!==v.length;m++){let y=v[m],b=nS;o.vmult(y,b),i.vadd(b,b);let T=tS;if(b.vsub(n,T),T.lengthSquared()<p*p){if(d)return!0;x=!0;let w=this.createContactEquation(a,c,e,t,l,h);w.ri.copy(T),w.ri.normalize(),w.ni.copy(w.ri),w.ri.scale(p,w.ri),b.vsub(i,w.rj),w.ri.vadd(n,w.ri),w.ri.vsub(a.position,w.ri),w.rj.vadd(i,w.rj),w.rj.vsub(c.position,w.rj),this.result.push(w),this.createFrictionEquationsFromContact(w,this.frictionResult);return}}for(let m=0,y=g.length;m!==y&&x===!1;m++){let b=f[m],T=g[m],w=iS;o.vmult(b,w);let I=sS;o.vmult(v[T[0]],I),I.vadd(i,I);let _=rS;w.scale(-p,_),n.vadd(_,_);let S=oS;_.vsub(I,S);let R=S.dot(w),E=aS;if(n.vsub(I,E),R<0&&E.dot(w)>0){let N=[];for(let F=0,O=T.length;F!==O;F++){let L=u.get();o.vmult(v[T[F]],L),i.vadd(L,L),N.push(L)}if(H1(N,w,n)){if(d)return!0;x=!0;let F=this.createContactEquation(a,c,e,t,l,h);w.scale(-p,F.ri),w.negate(F.ni);let O=u.get();w.scale(-R,O);let L=u.get();w.scale(-p,L),n.vsub(i,F.rj),F.rj.vadd(L,F.rj),F.rj.vadd(O,F.rj),F.rj.vadd(i,F.rj),F.rj.vsub(c.position,F.rj),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),u.release(O),u.release(L),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult);for(let D=0,k=N.length;D!==k;D++)u.release(N[D]);return}else for(let F=0;F!==T.length;F++){let O=u.get(),L=u.get();o.vmult(v[T[(F+1)%T.length]],O),o.vmult(v[T[(F+2)%T.length]],L),i.vadd(O,O),i.vadd(L,L);let D=Q1;L.vsub(O,D);let k=eS;D.unit(k);let X=u.get(),$=u.get();n.vsub(O,$);let se=$.dot(k);k.scale(se,X),X.vadd(O,X);let ae=u.get();if(X.vsub(n,ae),se>0&&se*se<D.lengthSquared()&&ae.lengthSquared()<p*p){if(d)return!0;let te=this.createContactEquation(a,c,e,t,l,h);X.vsub(i,te.rj),X.vsub(n,te.ni),te.ni.normalize(),te.ni.scale(p,te.ri),te.rj.vadd(i,te.rj),te.rj.vsub(c.position,te.rj),te.ri.vadd(n,te.ri),te.ri.vsub(a.position,te.ri),this.result.push(te),this.createFrictionEquationsFromContact(te,this.frictionResult);for(let Le=0,Y=N.length;Le!==Y;Le++)u.release(N[Le]);u.release(O),u.release(L),u.release(X),u.release(ae),u.release($);return}u.release(O),u.release(L),u.release(X),u.release(ae),u.release($)}for(let F=0,O=N.length;F!==O;F++)u.release(N[F])}}}planeConvex(e,t,n,i,s,o,a,c,l,h,d){let u=lS,f=cS;f.set(0,0,1),s.vmult(f,f);let g=0,v=hS;for(let p=0;p!==t.vertices.length;p++)if(u.copy(t.vertices[p]),o.vmult(u,u),i.vadd(u,u),u.vsub(n,v),f.dot(v)<=0){if(d)return!0;let m=this.createContactEquation(a,c,e,t,l,h),y=uS;f.scale(f.dot(v),y),u.vsub(y,y),y.vsub(n,m.ri),m.ni.copy(f),u.vsub(i,m.rj),m.ri.vadd(n,m.ri),m.ri.vsub(a.position,m.ri),m.rj.vadd(i,m.rj),m.rj.vsub(c.position,m.rj),this.result.push(m),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(m,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}boxConvex(e,t,n,i,s,o,a,c,l,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,n,i,s,o,a,c,e,t,d)}sphereHeightfield(e,t,n,i,s,o,a,c,l,h,d){let u=t.data,f=e.radius,g=t.elementSize,v=TS,p=wS;Pt.pointToLocalFrame(i,o,n,p);let x=Math.floor((p.x-f)/g)-1,m=Math.ceil((p.x+f)/g)+1,y=Math.floor((p.y-f)/g)-1,b=Math.ceil((p.y+f)/g)+1;if(m<0||b<0||x>u.length||y>u[0].length)return;x<0&&(x=0),m<0&&(m=0),y<0&&(y=0),b<0&&(b=0),x>=u.length&&(x=u.length-1),m>=u.length&&(m=u.length-1),b>=u[0].length&&(b=u[0].length-1),y>=u[0].length&&(y=u[0].length-1);let T=[];t.getRectMinMax(x,y,m,b,T);let w=T[0],I=T[1];if(p.z-f>I||p.z+f<w)return;let _=this.result;for(let S=x;S<m;S++)for(let R=y;R<b;R++){let E=_.length,N=!1;if(t.getConvexTrianglePillar(S,R,!1),Pt.pointToWorldFrame(i,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(N=this.sphereConvex(e,t.pillarConvex,n,v,s,o,a,c,e,t,d)),d&&N||(t.getConvexTrianglePillar(S,R,!0),Pt.pointToWorldFrame(i,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(N=this.sphereConvex(e,t.pillarConvex,n,v,s,o,a,c,e,t,d)),d&&N))return!0;if(_.length-E>2)return}}boxHeightfield(e,t,n,i,s,o,a,c,l,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,n,i,s,o,a,c,e,t,d)}convexHeightfield(e,t,n,i,s,o,a,c,l,h,d){let u=t.data,f=t.elementSize,g=e.boundingSphereRadius,v=MS,p=SS,x=bS;Pt.pointToLocalFrame(i,o,n,x);let m=Math.floor((x.x-g)/f)-1,y=Math.ceil((x.x+g)/f)+1,b=Math.floor((x.y-g)/f)-1,T=Math.ceil((x.y+g)/f)+1;if(y<0||T<0||m>u.length||b>u[0].length)return;m<0&&(m=0),y<0&&(y=0),b<0&&(b=0),T<0&&(T=0),m>=u.length&&(m=u.length-1),y>=u.length&&(y=u.length-1),T>=u[0].length&&(T=u[0].length-1),b>=u[0].length&&(b=u[0].length-1);let w=[];t.getRectMinMax(m,b,y,T,w);let I=w[0],_=w[1];if(!(x.z-g>_||x.z+g<I))for(let S=m;S<y;S++)for(let R=b;R<T;R++){let E=!1;if(t.getConvexTrianglePillar(S,R,!1),Pt.pointToWorldFrame(i,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(E=this.convexConvex(e,t.pillarConvex,n,v,s,o,a,c,null,null,d,p,null)),d&&E||(t.getConvexTrianglePillar(S,R,!0),Pt.pointToWorldFrame(i,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(E=this.convexConvex(e,t.pillarConvex,n,v,s,o,a,c,null,null,d,p,null)),d&&E))return!0}}sphereParticle(e,t,n,i,s,o,a,c,l,h,d){let u=xS;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=e.radius*e.radius){if(d)return!0;let g=this.createContactEquation(c,a,t,e,l,h);u.normalize(),g.rj.copy(u),g.rj.scale(e.radius,g.rj),g.ni.copy(u),g.ni.negate(g.ni),g.ri.set(0,0,0),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}planeParticle(e,t,n,i,s,o,a,c,l,h,d){let u=pS;u.set(0,0,1),a.quaternion.vmult(u,u);let f=mS;if(i.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;let v=this.createContactEquation(c,a,t,e,l,h);v.ni.copy(u),v.ni.negate(v.ni),v.ri.set(0,0,0);let p=gS;u.scale(u.dot(i),p),i.vsub(p,p),v.rj.copy(p),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(e,t,n,i,s,o,a,c,l,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,n,i,s,o,a,c,e,t,d)}convexParticle(e,t,n,i,s,o,a,c,l,h,d){let u=-1,f=yS,g=_S,v=null,p=vS;if(p.copy(i),p.vsub(n,p),s.conjugate(og),og.vmult(p,p),e.pointIsInside(p)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(n,s),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(s);for(let x=0,m=e.faces.length;x!==m;x++){let y=[e.worldVertices[e.faces[x][0]]],b=e.worldFaceNormals[x];i.vsub(y[0],ag);let T=-b.dot(ag);if(v===null||Math.abs(T)<Math.abs(v)){if(d)return!0;v=T,u=x,f.copy(b)}}if(u!==-1){let x=this.createContactEquation(c,a,t,e,l,h);f.scale(v,g),g.vadd(i,g),g.vsub(n,g),x.rj.copy(g),f.negate(x.ni),x.ri.set(0,0,0);let m=x.ri,y=x.rj;m.vadd(i,m),m.vsub(c.position,m),y.vadd(n,y),y.vsub(a.position,y),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(e,t,n,i,s,o,a,c,l,h,d){return this.convexHeightfield(t,e,i,n,o,s,c,a,l,h,d)}particleCylinder(e,t,n,i,s,o,a,c,l,h,d){return this.convexParticle(t,e,i,n,o,s,c,a,l,h,d)}sphereTrimesh(e,t,n,i,s,o,a,c,l,h,d){let u=R1,f=I1,g=P1,v=L1,p=N1,x=F1,m=O1,y=C1,b=A1,T=z1;Pt.pointToLocalFrame(i,o,n,p);let w=e.radius;m.lowerBound.set(p.x-w,p.y-w,p.z-w),m.upperBound.set(p.x+w,p.y+w,p.z+w),t.getTrianglesInAABB(m,T);let I=E1,_=e.radius*e.radius;for(let F=0;F<T.length;F++)for(let O=0;O<3;O++)if(t.getVertex(t.indices[T[F]*3+O],I),I.vsub(p,b),b.lengthSquared()<=_){if(y.copy(I),Pt.pointToWorldFrame(i,o,y,I),I.vsub(n,b),d)return!0;let L=this.createContactEquation(a,c,e,t,l,h);L.ni.copy(b),L.ni.normalize(),L.ri.copy(L.ni),L.ri.scale(e.radius,L.ri),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),L.rj.copy(I),L.rj.vsub(c.position,L.rj),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult)}for(let F=0;F<T.length;F++)for(let O=0;O<3;O++){t.getVertex(t.indices[T[F]*3+O],u),t.getVertex(t.indices[T[F]*3+(O+1)%3],f),f.vsub(u,g),p.vsub(f,x);let L=x.dot(g);p.vsub(u,x);let D=x.dot(g);if(D>0&&L<0&&(p.vsub(u,x),v.copy(g),v.normalize(),D=x.dot(v),v.scale(D,x),x.vadd(u,x),x.distanceTo(p)<e.radius)){if(d)return!0;let X=this.createContactEquation(a,c,e,t,l,h);x.vsub(p,X.ni),X.ni.normalize(),X.ni.scale(e.radius,X.ri),X.ri.vadd(n,X.ri),X.ri.vsub(a.position,X.ri),Pt.pointToWorldFrame(i,o,x,x),x.vsub(c.position,X.rj),Pt.vectorToWorldFrame(o,X.ni,X.ni),Pt.vectorToWorldFrame(o,X.ri,X.ri),this.result.push(X),this.createFrictionEquationsFromContact(X,this.frictionResult)}}let S=D1,R=B1,E=U1,N=T1;for(let F=0,O=T.length;F!==O;F++){t.getTriangleVertices(T[F],S,R,E),t.getNormal(T[F],N),p.vsub(S,x);let L=x.dot(N);if(N.scale(L,x),p.vsub(x,x),L=x.distanceTo(p),ri.pointInTriangle(x,S,R,E)&&L<e.radius){if(d)return!0;let D=this.createContactEquation(a,c,e,t,l,h);x.vsub(p,D.ni),D.ni.normalize(),D.ni.scale(e.radius,D.ri),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),Pt.pointToWorldFrame(i,o,x,x),x.vsub(c.position,D.rj),Pt.vectorToWorldFrame(o,D.ni,D.ni),Pt.vectorToWorldFrame(o,D.ri,D.ri),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}}T.length=0}planeTrimesh(e,t,n,i,s,o,a,c,l,h,d){let u=new A,f=M1;f.set(0,0,1),s.vmult(f,f);for(let g=0;g<t.vertices.length/3;g++){t.getVertex(g,u);let v=new A;v.copy(u),Pt.pointToWorldFrame(i,o,v,u);let p=S1;if(u.vsub(n,p),f.dot(p)<=0){if(d)return!0;let m=this.createContactEquation(a,c,e,t,l,h);m.ni.copy(f);let y=w1;f.scale(p.dot(f),y),u.vsub(y,y),m.ri.copy(y),m.ri.vsub(a.position,m.ri),m.rj.copy(u),m.rj.vsub(c.position,m.rj),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}}}},_r=new A,To=new A,Ao=new A,v1=new A,y1=new A,_1=new zn,b1=new zn,M1=new A,S1=new A,w1=new A,T1=new A,A1=new A;new A;var E1=new A,C1=new A,R1=new A,I1=new A,P1=new A,L1=new A,N1=new A,F1=new A,D1=new A,B1=new A,U1=new A,O1=new Jn,z1=[],ah=new A,rg=new A,k1=new A,V1=new A,G1=new A;function H1(r,e,t){let n=null,i=r.length;for(let s=0;s!==i;s++){let o=r[s],a=k1;r[(s+1)%i].vsub(o,a);let c=V1;a.cross(e,c);let l=G1;t.vsub(o,l);let h=c.dot(l);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var lh=new A,W1=new A,q1=new A,X1=new A,Y1=[new A,new A,new A,new A,new A,new A],j1=new A,Z1=new A,K1=new A,$1=new A,J1=new A,Q1=new A,eS=new A,tS=new A,nS=new A,iS=new A,sS=new A,rS=new A,oS=new A,aS=new A;new A;new A;var lS=new A,cS=new A,hS=new A,uS=new A,dS=new A,fS=new A,pS=new A,mS=new A,gS=new A,xS=new A,og=new zn,vS=new A;new A;var yS=new A,ag=new A,_S=new A,bS=new A,MS=new A,SS=[0],wS=new A,TS=new A,xh=class{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){let n=t;t=e,e=n}return e<<16|t}set(e,t){let n=this.getKey(e,t),i=this.current,s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let o=i.length-1;o>=s;o--)i[o+1]=i[o];i[s]=n}}tick(){let e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){let n=this.current,i=this.previous,s=n.length,o=i.length,a=0;for(let c=0;c<s;c++){let l=!1,h=n[c];for(;h>i[a];)a++;l=h===i[a],l||lg(e,h)}a=0;for(let c=0;c<o;c++){let l=!1,h=i[c];for(;h>n[a];)a++;l=n[a]===h,l||lg(t,h)}}};function lg(r,e){r.push((e&4294901760)>>16,e&65535)}var Hd=(r,e)=>r<e?`${r}-${e}`:`${e}-${r}`,Qd=class{constructor(){this.data={keys:[]}}get(e,t){let n=Hd(e,t);return this.data[n]}set(e,t,n){let i=Hd(e,t);this.get(e,t)||this.data.keys.push(i),this.data[i]=n}delete(e,t){let n=Hd(e,t),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let e=this.data,t=e.keys;for(;t.length>0;){let n=t.pop();delete e[n]}}},vh=class extends hh{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip!==void 0?e.quatNormalizeSkip:0,this.quatNormalizeFast=e.quatNormalizeFast!==void 0?e.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new A,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new A,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase!==void 0?e.broadphase:new qd,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver!==void 0?e.solver:new Zd,this.constraints=[],this.narrowphase=new Jd(this),this.collisionMatrix=new ch,this.collisionMatrixPrevious=new ch,this.bodyOverlapKeeper=new xh,this.shapeOverlapKeeper=new xh,this.contactmaterials=[],this.contactMaterialTable=new Qd,this.defaultMaterial=new Sr("default"),this.defaultContactMaterial=new Mr(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){let e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){let t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,n){n instanceof Eo?this.raycastClosest(e,t,{skipBackfaces:!0},n):this.raycastAll(e,t,{skipBackfaces:!0},n)}raycastAll(e,t,n,i){return n===void 0&&(n={}),n.mode=ri.ALL,n.from=e,n.to=t,n.callback=i,Wd.intersectWorld(this,n)}raycastAny(e,t,n,i){return n===void 0&&(n={}),n.mode=ri.ANY,n.from=e,n.to=t,n.result=i,Wd.intersectWorld(this,n)}raycastClosest(e,t,n,i){return n===void 0&&(n={}),n.mode=ri.CLOSEST,n.from=e,n.to=t,n.result=i,Wd.intersectWorld(this,n)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof ot&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;let t=this.bodies.length-1,n=this.bodies,i=n.indexOf(e);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){let t=this.bodies;for(let n=0;n<t.length;n++){let i=t[n].shapes;for(let s=0;s<i.length;s++){let o=i[s];if(o.id===e)return o}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){let t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);let n=gn.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{let i=n-this.lastCallTime;this.step(e,i,t)}this.lastCallTime=n}step(e,t,n){if(n===void 0&&(n=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;let i=gn.now(),s=0;for(;this.accumulator>=e&&s<n&&(this.internalStep(e),this.accumulator-=e,s++,!(gn.now()-i>e*1e3)););this.accumulator=this.accumulator%e;let o=this.accumulator/e;for(let a=0;a!==this.bodies.length;a++){let c=this.bodies[a];c.previousPosition.lerp(c.position,o,c.interpolatedPosition),c.previousQuaternion.slerp(c.quaternion,o,c.interpolatedQuaternion),c.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;let t=this.contacts,n=IS,i=PS,s=this.bodies.length,o=this.bodies,a=this.solver,c=this.gravity,l=this.doProfiling,h=this.profile,d=ot.DYNAMIC,u=-1/0,f=this.constraints,g=RS;c.length();let v=c.x,p=c.y,x=c.z,m=0;for(l&&(u=gn.now()),m=0;m!==s;m++){let F=o[m];if(F.type===d){let O=F.force,L=F.mass;O.x+=L*v,O.y+=L*p,O.z+=L*x}}for(let F=0,O=this.subsystems.length;F!==O;F++)this.subsystems[F].update();l&&(u=gn.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),l&&(h.broadphase=gn.now()-u);let y=f.length;for(m=0;m!==y;m++){let F=f[m];if(!F.collideConnected)for(let O=n.length-1;O>=0;O-=1)(F.bodyA===n[O]&&F.bodyB===i[O]||F.bodyB===n[O]&&F.bodyA===i[O])&&(n.splice(O,1),i.splice(O,1))}this.collisionMatrixTick(),l&&(u=gn.now());let b=CS,T=t.length;for(m=0;m!==T;m++)b.push(t[m]);t.length=0;let w=this.frictionEquations.length;for(m=0;m!==w;m++)g.push(this.frictionEquations[m]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,t,b,this.frictionEquations,g),l&&(h.narrowphase=gn.now()-u),l&&(u=gn.now()),m=0;m<this.frictionEquations.length;m++)a.addEquation(this.frictionEquations[m]);let I=t.length;for(let F=0;F!==I;F++){let O=t[F],L=O.bi,D=O.bj,k=O.si,X=O.sj,$;if(L.material&&D.material?$=this.getContactMaterial(L.material,D.material)||this.defaultContactMaterial:$=this.defaultContactMaterial,$.friction,L.material&&D.material&&(L.material.friction>=0&&D.material.friction>=0&&L.material.friction*D.material.friction,L.material.restitution>=0&&D.material.restitution>=0&&(O.restitution=L.material.restitution*D.material.restitution)),a.addEquation(O),L.allowSleep&&L.type===ot.DYNAMIC&&L.sleepState===ot.SLEEPING&&D.sleepState===ot.AWAKE&&D.type!==ot.STATIC){let se=D.velocity.lengthSquared()+D.angularVelocity.lengthSquared(),ae=D.sleepSpeedLimit**2;se>=ae*2&&(L.wakeUpAfterNarrowphase=!0)}if(D.allowSleep&&D.type===ot.DYNAMIC&&D.sleepState===ot.SLEEPING&&L.sleepState===ot.AWAKE&&L.type!==ot.STATIC){let se=L.velocity.lengthSquared()+L.angularVelocity.lengthSquared(),ae=L.sleepSpeedLimit**2;se>=ae*2&&(D.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(L,D,!0),this.collisionMatrixPrevious.get(L,D)||(Ba.body=D,Ba.contact=O,L.dispatchEvent(Ba),Ba.body=L,D.dispatchEvent(Ba)),this.bodyOverlapKeeper.set(L.id,D.id),this.shapeOverlapKeeper.set(k.id,X.id)}for(this.emitContactEvents(),l&&(h.makeContactConstraints=gn.now()-u,u=gn.now()),m=0;m!==s;m++){let F=o[m];F.wakeUpAfterNarrowphase&&(F.wakeUp(),F.wakeUpAfterNarrowphase=!1)}for(y=f.length,m=0;m!==y;m++){let F=f[m];F.update();for(let O=0,L=F.equations.length;O!==L;O++){let D=F.equations[O];a.addEquation(D)}}a.solve(e,this),l&&(h.solve=gn.now()-u),a.removeAllEquations();let _=Math.pow;for(m=0;m!==s;m++){let F=o[m];if(F.type&d){let O=_(1-F.linearDamping,e),L=F.velocity;L.scale(O,L);let D=F.angularVelocity;if(D){let k=_(1-F.angularDamping,e);D.scale(k,D)}}}this.dispatchEvent(ES),l&&(u=gn.now());let R=this.stepnumber%(this.quatNormalizeSkip+1)===0,E=this.quatNormalizeFast;for(m=0;m!==s;m++)o[m].integrate(e,R,E);this.clearForces(),this.broadphase.dirty=!0,l&&(h.integrate=gn.now()-u),this.stepnumber+=1,this.dispatchEvent(AS);let N=!0;if(this.allowSleep)for(N=!1,m=0;m!==s;m++){let F=o[m];F.sleepTick(this.time),F.sleepState!==ot.SLEEPING&&(N=!0)}this.hasActiveBodies=N}emitContactEvents(){let e=this.hasAnyEventListener("beginContact"),t=this.hasAnyEventListener("endContact");if((e||t)&&this.bodyOverlapKeeper.getDiff(gs,xs),e){for(let s=0,o=gs.length;s<o;s+=2)Ua.bodyA=this.getBodyById(gs[s]),Ua.bodyB=this.getBodyById(gs[s+1]),this.dispatchEvent(Ua);Ua.bodyA=Ua.bodyB=null}if(t){for(let s=0,o=xs.length;s<o;s+=2)Oa.bodyA=this.getBodyById(xs[s]),Oa.bodyB=this.getBodyById(xs[s+1]),this.dispatchEvent(Oa);Oa.bodyA=Oa.bodyB=null}gs.length=xs.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(gs,xs),n){for(let s=0,o=gs.length;s<o;s+=2){let a=this.getShapeById(gs[s]),c=this.getShapeById(gs[s+1]);vs.shapeA=a,vs.shapeB=c,a&&(vs.bodyA=a.body),c&&(vs.bodyB=c.body),this.dispatchEvent(vs)}vs.bodyA=vs.bodyB=vs.shapeA=vs.shapeB=null}if(i){for(let s=0,o=xs.length;s<o;s+=2){let a=this.getShapeById(xs[s]),c=this.getShapeById(xs[s+1]);ys.shapeA=a,ys.shapeB=c,a&&(ys.bodyA=a.body),c&&(ys.bodyB=c.body),this.dispatchEvent(ys)}ys.bodyA=ys.bodyB=ys.shapeA=ys.shapeB=null}}clearForces(){let e=this.bodies,t=e.length;for(let n=0;n!==t;n++){let i=e[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new Jn;var Wd=new ri,gn=globalThis.performance||{};if(!gn.now){let r=Date.now();gn.timing&&gn.timing.navigationStart&&(r=gn.timing.navigationStart),gn.now=()=>Date.now()-r}new A;var AS={type:"postStep"},ES={type:"preStep"},Ba={type:ot.COLLIDE_EVENT_NAME,body:null,contact:null},CS=[],RS=[],IS=[],PS=[],gs=[],xs=[],Ua={type:"beginContact",bodyA:null,bodyB:null},Oa={type:"endContact",bodyA:null,bodyB:null},vs={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},ys={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var Va=.03;function NS(r){for(let e of Object.keys(r.attributes))["position","normal","uv"].includes(e)||r.deleteAttribute(e);return r.attributes.uv||r.setAttribute("uv",new Ct(new Float32Array(r.attributes.position.count*2),2)),r}function yh(r,{keep:e=!1}={}){let t=new dn;r.forEach(c=>{c.updateWorldMatrix(!0,!1),t.expandByObject(c)});let n=t.getCenter(new V),i=t.getSize(new V),s=new et().makeTranslation(-n.x,-n.y,-n.z),o=new Map;for(let c of r){let l=NS((c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone()).applyMatrix4(new et().multiplyMatrices(s,c.matrixWorld)));o.has(c.material)||o.set(c.material,[]),o.get(c.material).push(l),e||c.removeFromParent()}let a=new Mt;for(let[c,l]of o){let h=new rt(So(l),c);h.castShadow=h.receiveShadow=!0,a.add(h)}return a.position.copy(n),{group:a,size:i}}function gg(r){let e=new Mt,t=new dn;for(let[i,s,o]of r){let a=new rt(i,new kt({color:s,roughness:.7}));a.position.y=o,a.castShadow=a.receiveShadow=!0,e.add(a)}t.setFromObject(e);let n=t.getCenter(new V);return e.children.forEach(i=>i.position.sub(n)),{group:e,size:t.getSize(new V)}}function xg(r,e,t=(i,s)=>[i,s],n=[]){let i=new vh({gravity:new A(0,-9.8,0),allowSleep:!0});i.broadphase=new fh(i),i.defaultContactMaterial.friction=.45,i.defaultContactMaterial.restitution=.2;let s=new Sr("ground"),o=new Sr("tyres");i.addContactMaterial(new Mr(o,s,{friction:1,restitution:.05})),i.addContactMaterial(new Mr(o,o,{friction:.3,restitution:.1}));let a=(S,R,E,N,F,O)=>{let[L,D]=t(N,O),k=new ot({type:ot.STATIC,material:s,shape:new $i(new A(S/2,R/2,E/2))});k.position.set(L,F,D),k.aabbNeedsUpdate=!0,i.addBody(k)};a(50.9,1,12.4,-16.55,Va-.5,0),a(20,1,12.4,27,Va-.5,0),a(8.4,1,5.1,12.94,Va-.5,3.56);let c=new ot({type:ot.STATIC,material:s,shape:new $i(new A(300,.5,300))});c.position.set(20,-.5,60),c.aabbNeedsUpdate=!0,i.addBody(c),a(16.2,.25,.18,-.35,.15,.42),a(16.8,.25,5.7,0,.13,-2.48),a(10.9,.22,5.45,-14.25,.12,-2.7),a(22.25,.22,5.45,-30.795,.12,-2.7),a(20,.22,5.45,27,.12,-2.7),a(8.4,.9,.1,12.94,.45,.99),a(8.4,.9,.1,12.94,.45,6.09);let l=[];function h({group:S,size:R},E,N,{mass:F=1,shape:O,yaw:L=0,y:D,material:k}={}){S.position.set(E,D??Va+R.y/2+.002,N),S.rotation.y=L,r.add(S);let X=new ot({mass:F,shape:O??new $i(new A(R.x/2,R.y/2,R.z/2)),material:k,linearDamping:.12,angularDamping:.25,sleepSpeedLimit:.15,sleepTimeLimit:.4});return X.position.copy(S.position),X.quaternion.copy(S.quaternion),X.aabbNeedsUpdate=!0,i.addBody(X),X.sleep(),l.push({group:S,body:X,home:[S.position.clone(),S.quaternion.clone()]}),X}let d=S=>({group:S.group.clone(),size:S.size}),u=[];e.traverse(S=>S.isMesh&&u.push(S));let f=u.filter(S=>/^Red.?stool.?seat/i.test(S.name)),g=u.filter(S=>/^Stool.?leg/i.test(S.name)),v=S=>S.getWorldPosition(new V),p=null;for(let S of f){let R=v(S),E=g.filter(F=>{let O=v(F);return Math.hypot(O.x-R.x,O.z-R.z)<.4}),N=yh([S,...E]);p||(p=N),h(N,N.group.position.x,N.group.position.z,{mass:.8})}let x=u.find(S=>/^Spare.?tyre/i.test(S.name)),m=x&&yh([x],{keep:!0}),y=gg([[new $t(.38,.04,.38),14243883,.02],[new us(.15,.5,16),15231279,.29],[new hs(.095,.11,.07,16),16052196,.25]]),b=gg([[new $t(.46,.82,.52),3107397,.41],[new $t(.5,.06,.58),12729133,.85],[new hs(.06,.06,.5,10).rotateX(Math.PI/2),1908511,.06]]),T=new ka(.05,.19,.54,10);if(p)for(let[S,R,E]of[[-9.6,3.1,.3],[-9,3.8,-.5],[2.7,2.5,.2],[3.1,3.1,-.4],[2.4,3.9,.2],[-16.5,4.4,.9]])h(d(p),S,R,{mass:.8,yaw:E});if(p)for(let[S,R,E]of[[-41.2,-1.8,.2],[-40,-1.8,-.3],[-38.6,-1.8,.5]])h(d(p),S,R,{mass:.8,yaw:E,y:.222+p.size.y/2});let w=[];e.traverse(S=>!S.isMesh&&/^Parked.?scooter/i.test(S.name)&&w.push(S));for(let S of w){let R=[];S.traverse(L=>L.isMesh&&R.push(L));let E=yh(R),{y:N,z:F}=E.size;h(E,E.group.position.x,E.group.position.z,{mass:6,material:o,shape:new $i(new A(.12,N/2,F/2))}).addShape(new $i(new A(.33,.06,.08)),new A(0,N/2-.34,-(F/2-.38)))}if(m){let S=m.size,R=new ka(S.x/2,S.x/2,S.y,12);for(let[E,N,F]of[[7.4,1.3,0],[7.4,1.3,1],[4.2,4.6,0]])h(d(m),E,N,{mass:2,shape:R,y:Va+S.y*(F+.5)+.002})}for(let[S,R]of[[-15,2.5],[-14,2.5],[-13,2.5],[19,3],[19.8,3.6],[20.6,4.2],[33.5,2.8]])h(d(y),...t(S,R),{mass:.5,shape:T});for(let[S,R,E]of[[24.4,.4,0],[25,.4,.1],[32.6,.4,-.1]])h(d(b),...t(S,R),{mass:3,yaw:E});for(let S of n){let R=yh([S]);h(R,R.group.position.x,R.group.position.z,{mass:2.2,y:R.size.y/2+.002})}let I=new ot({type:ot.KINEMATIC,shape:new $i(new A(.95,.55,.26)),allowSleep:!1});i.addBody(I);let _=new A(0,1,0);return{props:l,bikeBody:I,onHit(S){I.addEventListener("collide",R=>{let E=Math.abs(R.contact.getImpactVelocityAlongNormal());if(E<.6||R.body.type!==ot.DYNAMIC)return;let N=R.body,F=N.mass>4,O=()=>(Math.random()-.5)*E*(F?.6:2.2),L=I.velocity.x,D=I.velocity.z,k=Math.hypot(L,D)||1,X=E*(F?.6:.4);N.velocity.y+=Math.min(3,E*.45)/(F?4:1),N.angularVelocity.set(N.angularVelocity.x+D/k*X+O(),N.angularVelocity.y+O()*.5,N.angularVelocity.z-L/k*X+O()),S(E)})},step(S,R,E,N){let F=Math.abs(E)>.01;I.position.set(R.position.x,.6,R.position.z),I.quaternion.setFromAxisAngle(_,N),I.velocity.set(Math.cos(N)*E,0,-Math.sin(N)*E);let O=l.some(L=>L.body.sleepState!==ot.SLEEPING);if(!F&&!O)return!1;i.step(1/60,S,4);for(let L of l)L.body.position.y<-2&&L.body.sleep(),L.group.position.copy(L.body.position),L.group.quaternion.copy(L.body.quaternion);return!0},reset(){for(let S of l){let[R,E]=S.home;S.body.position.copy(R),S.body.quaternion.copy(E),S.body.velocity.setZero(),S.body.angularVelocity.setZero(),S.body.aabbNeedsUpdate=!0,S.body.sleep(),S.group.position.copy(R),S.group.quaternion.copy(E)}}}}function vg(){let r=null,e=null,t=localStorage.getItem("ride-muted")==="1";function n(){if(r||t)return;r=new AudioContext;let i=r.createGain();i.gain.value=0,i.connect(r.destination);let s=r.createOscillator();s.type="sawtooth";let o=r.createOscillator();o.type="square";let a=r.createBiquadFilter();a.type="lowpass",a.frequency.value=380,a.Q.value=3;let c=r.createGain();c.gain.value=.55;let l=r.createOscillator();l.type="square";let h=r.createGain();h.gain.value=.45,l.connect(h).connect(c.gain),s.connect(a),o.connect(a),a.connect(c).connect(i);for(let x of[s,o,l])x.start();let d=r.sampleRate*2,u=r.createBuffer(1,d,r.sampleRate),f=u.getChannelData(0);for(let x=0;x<d;x++)f[x]=Math.random()*2-1;let g=r.createBufferSource();g.buffer=u,g.loop=!0;let v=r.createBiquadFilter();v.type="bandpass",v.frequency.value=2300,v.Q.value=9;let p=r.createGain();p.gain.value=0,g.connect(v).connect(p).connect(r.destination),g.start(),e={master:i,body:s,sub:o,lfo:l,filter:a,skid:p,squeal:v}}return{start:n,get muted(){return t},toggle(){return t=!t,localStorage.setItem("ride-muted",t?"1":"0"),t||n(),t},update(i,s,o){if(!e)return;let a=r.currentTime,c=(o??Math.min(Math.abs(i)/7,1.3))+s*.12,l=30+c*78;e.body.frequency.setTargetAtTime(l,a,.06),e.sub.frequency.setTargetAtTime(l/2,a,.06),e.lfo.frequency.setTargetAtTime(l/2.3,a,.06),e.filter.frequency.setTargetAtTime(260+c*820,a,.08),e.master.gain.setTargetAtTime(t?0:.035+c*.06,a,.12)},thump(i){if(!r||t)return;let s=r.currentTime,o=Math.floor(r.sampleRate*.14),a=r.createBuffer(1,o,r.sampleRate),c=a.getChannelData(0);for(let u=0;u<o;u++)c[u]=(Math.random()*2-1)*(1-u/o)**3;let l=r.createBufferSource(),h=r.createBiquadFilter(),d=r.createGain();l.buffer=a,h.type="bandpass",h.frequency.value=160+Math.random()*120,d.gain.value=Math.min(.5,i*.12),l.connect(h).connect(d).connect(r.destination),l.start(s)},clunk(){if(!r||t)return;let i=r.currentTime,s=Math.floor(r.sampleRate*.05),o=r.createBuffer(1,s,r.sampleRate),a=o.getChannelData(0);for(let d=0;d<s;d++)a[d]=(Math.random()*2-1)*(1-d/s)**4;let c=r.createBufferSource(),l=r.createBiquadFilter(),h=r.createGain();c.buffer=o,l.type="bandpass",l.frequency.value=700,l.Q.value=2,h.gain.value=.22,c.connect(l).connect(h).connect(r.destination),c.start(i)},skid(i){if(!e)return;let s=r.currentTime;e.skid.gain.setTargetAtTime(t?0:i*.09,s,.04),e.squeal.frequency.setTargetAtTime(2e3+i*700,s,.1)},pause(i){r&&(i?r.suspend():r.resume())}}}var Co={uTime:{value:0}};function rf(r,{wind:e=null,water:t=null}={}){let n="fx"+(e?"w":"")+(t?"r":"");r.customProgramCacheKey=()=>n,r.onBeforeCompile=i=>{Object.assign(i.uniforms,Co),e&&(i.uniforms.uWind={value:new V(...e)}),t&&(i.uniforms.uFlow={value:new V(...t)}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying vec3 vFxWorld;`+(e?"uniform vec3 uWind;":"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(e?`{vec4 wp=modelMatrix*vec4(transformed,1.);
    float k=clamp((wp.y-uWind.y)/uWind.z,0.,1.5),s=sin(uTime*1.6+wp.x*.35+wp.z*.27)*.65+sin(uTime*2.7+wp.x*.9-wp.z*.4)*.3;
    transformed.x+=s*uWind.x*k;transformed.z+=s*uWind.x*k*.5;}`:"")).replace("#include <project_vertex>",`#include <project_vertex>
vFxWorld=(modelMatrix*vec4(transformed,1.)).xyz;`);let s=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime;varying vec3 vFxWorld;`+(t?"uniform vec3 uFlow;":""));t&&(s=s.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   {vec2 p=vFxWorld.xz-uFlow.xy*uTime;float t=uTime;
    vec2 g=vec2(cos(p.x*.8+t*1.1)*.5+cos((p.x+p.y)*.55-t*.7)*.35+cos(p.x*2.3-p.y*1.7+t*2.)*.15,
                sin(p.y*1.05-t*.9)*.5+cos((p.x-p.y)*.65+t*1.3)*.35+sin(p.y*2.1+p.x*1.3-t*1.8)*.15);
    normal=normalize(normal+(viewMatrix*vec4(g.x*uFlow.z,0.,g.y*uFlow.z,0.)).xyz);}`)),i.fragmentShader=s},r.needsUpdate=!0}function yg(r,e,t){let n=!1;for(let i=0,s=r.length-1;i<r.length;s=i++){let[o,a]=r[i],[c,l]=r[s];a>t!=l>t&&e<o+(t-a)*(c-o)/(l-a)&&(n=!n)}return n}function FS(r,e,t){let n=1e9;for(let i=0,s=r.length-1;i<r.length;s=i++){let[o,a]=r[s],[c,l]=r[i],h=c-o,d=l-a,u=Math.max(0,Math.min(1,((e-o)*h+(t-a)*d)/(h*h+d*d)));n=Math.min(n,Math.hypot(e-o-u*h,t-a-u*d))}return n}var sf=(r,e,t,n=0)=>e>r[0]-n&&e<r[1]+n&&t>r[2]-n&&t<r[3]+n;function _g(r,e,t){let n=new tn;n.setAttribute("position",new Ct([-.035,0,0,.035,0,0,0,.34,0],3)),n.setAttribute("normal",new Ct([0,0,1,0,0,1,0,0,1],3)),n.setAttribute("color",new Ct([.55,.6,.5,.55,.6,.5,1.25,1.2,1],3));let i=new da({vertexColors:!0,side:nn});i.onBeforeCompile=v=>{v.uniforms.uTime=Co.uTime,v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <project_vertex>",`vec4 mvPosition=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     mvPosition=instanceMatrix*mvPosition;
    #endif
    {float k=position.y/.34,w=sin(uTime*2.1+mvPosition.x*.45+mvPosition.z*.3)*.6+sin(uTime*3.4+mvPosition.x*1.3)*.3+.35;
     mvPosition.x+=w*.11*k*k;mvPosition.z+=w*.05*k*k;}
    mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;`)},i.customProgramCacheKey=()=>"grass";let s=7,o=()=>(s=s*16807%2147483647)/2147483647,a=[];r.islands.forEach((v,p)=>{let x=[v.land,...v.bank?[v.bank]:[]],m=[...v.roads,...v.blocks,...v.paved??[],v.strip,v.runway.apron,[v.runway.x0-2,v.runway.x1+2,v.runway.z-5,v.runway.z+5]],y=x.flat().map(E=>E[0]),b=x.flat().map(E=>E[1]),T=Math.min(...y),w=Math.max(...y),I=Math.min(...b),_=Math.max(...b),S=0,R=0;for(;S<1500&&R++<4e4;){let E=T+o()*(w-T),N=I+o()*(_-I),F=x.find(O=>yg(O,E,N));!F||FS(F,E,N)<3.6||m.some(O=>sf(O,E,N,.8))||p===0&&(N<-7||sf(r.letters?[r.letters.x-7,r.letters.x+7,r.letters.z-1,r.letters.z+1]:[0,0,0,0],E,N))||p===1&&(N<107.5||v.beach&&yg(v.beach,E,N)||N>180)||e.rects.some(O=>sf(O,E,N,.4))||e.circles.some(([O,L,D])=>Math.hypot(E-O,N-L)<D+.4)||r.pads.some(O=>Math.abs(E-O.x)<2.6&&N>O.z-4.2&&N<O.z+2)||(a.push([E,N,p]),S++)}});let c=5,l=new Ui(n,i,a.length*c),h=new et,d=new bn,u=new je,f=new V(0,1,0),g=0;for(let[v,p,x]of a)for(let m=0;m<c;m++){let y=o()*Math.PI*2,b=o()*.28,T=.7+o()*.7;d.setFromAxisAngle(f,o()*Math.PI),h.compose(new V(v+Math.cos(y)*b,0,p+Math.sin(y)*b),d,new V(T,T*(.8+o()*.5),T)),l.setMatrixAt(g,h),l.setColorAt(g,u.copy(t[x]).multiplyScalar(.85+o()*.3)),g++}return l.receiveShadow=!0,l.frustumCulled=!1,l}function bg(r,e){let t=[],n=[],i=[],s=(d,u)=>{let f=0;for(let m=0;m<d.length;m++){let y=d[m],b=d[(m+1)%d.length];f+=y[0]*b[1]-b[0]*y[1]}let g=f>0?1:-1,v=d.length,p=d.map((m,y)=>{let b=d[(y+1)%v],T=Math.hypot(b[0]-m[0],b[1]-m[1]);return[g*(b[1]-m[1])/T,-g*(b[0]-m[0])/T]}),x=0;for(let m=0;m<v;m++){let y=d[m],b=d[(m+1)%v],T=Math.hypot(b[0]-y[0],b[1]-y[1]);if(u(y,b)){x+=T;continue}let w=(R,E)=>{let N=p[(R-1+v)%v],F=p[R%v];if(!(!u(d[(R-1+v)%v],d[R%v])&&!u(d[R%v],d[(R+1)%v])))return E;let L=N[0]+F[0],D=N[1]+F[1],k=Math.hypot(L,D)||1,X=Math.max(.5,(L*F[0]+D*F[1])/k);return[L/k/X,D/k/X]},I=w(m,p[m]),_=w(m+1,p[m]),S=t.length/3;for(let[R,E,N]of[[y,I,x],[b,_,x+T]])for(let F of[.7,2.2])t.push(R[0]+E[0]*F,-.18,R[1]+E[1]*F),n.push(N,(F-.7)/1.5);i.push(S,S+1,S+2,S+1,S+3,S+2),x+=T}},[o,a]=r.islands;s(o.land,()=>!1),s(a.land,e),s(a.bank,e);let c=new tn;c.setAttribute("position",new Ct(t,3)),c.setAttribute("uv",new Ct(n,2)),c.setIndex(i);let l=new fn({transparent:!0,depthWrite:!1,side:nn,uniforms:{uTime:Co.uTime,uColor:{value:new je(1,1,1)}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uTime;uniform vec3 uColor;varying vec2 vUv;void main(){
   float w=.5+.5*sin(uTime*1.05+vUv.x*.19),edge=.12+.5*w;
   float line=smoothstep(edge-.14,edge,vUv.y)*(1.-smoothstep(edge,edge+.07,vUv.y));
   float wash=(1.-smoothstep(0.,edge,vUv.y))*.3*(1.-w);
   float a=(line*.8+wash)*(.7+.3*sin(vUv.x*2.3+uTime*1.6))*(1.-smoothstep(.8,1.,vUv.y));
   gl_FragColor=vec4(uColor,a*.75);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}),h=new rt(c,l);return h.renderOrder=1,h}var Sn=1024,Mg=600,Sg=64,ln=Mg-Sg,Ha=1.8,bh=8,DS=2,BS=Ha+bh+DS,Gs='"Helvetica Neue","PingFang TC","Heiti TC",Arial,sans-serif',Hs="ui-monospace,Menlo,monospace",_h=r=>r<0?0:r>1?1:r*r*(3-2*r),Ga=r=>r<0?0:r>1?1:1-(1-r)**3;function of(r,e,t){let n=/[　-鿿]/.test(e),i=n?[...e]:e.split(" "),s=[],o="";for(let a of i){let c=o?o+(n?"":" ")+a:a;r.measureText(c).width>t&&o?(s.push(o),o=a):o=c}return o&&s.push(o),s}function wg(r,e,{still:t,tr:n,lang:i,bike:s,world:o,projects:a}){let c=document.createElement("canvas");c.width=Sn,c.height=Mg;let l=c.getContext("2d"),h=new mi(c);h.colorSpace=Ut,h.anisotropy=4;let d=0,u=!1,f=null,g=1,v=-1,p=r.colour==="#2b2f33"?"#ffc98c":r.colour;function x(pe){l.fillStyle="#1f2427",l.fillRect(0,0,Sn,ln),l.fillStyle=r.colour,l.fillRect(0,0,18,ln);let ve=t?1:Ga(pe/.45);l.fillStyle="#f3e9d6",l.font=`bold 96px ${Gs}`,l.fillText(r.title,60-(1-ve)*700,130,920),l.fillStyle=p,l.fillRect(60,160,220*ve,8);let we=i()==="zh"&&e.zh||r.blurb;l.font=`44px ${Gs}`,l.fillStyle="#e2d8c6";let ze=of(l,we,900).slice(0,4),Ee=ze.join("").length,oe=t?Ee:Math.floor(Ee*_h((pe-.35)/1.2));ze.forEach((me,We)=>{oe<=0||(l.fillText(me.slice(0,oe),60,250+We*62),oe-=me.length)})}function m(pe){l.fillStyle="#1f2427",l.fillRect(0,0,Sn,ln),l.fillStyle=r.colour,l.fillRect(0,0,18,ln);let ve=t?1:Ga(pe/.5);l.globalAlpha=ve,l.fillStyle="#9aa0a6",l.font=`bold 30px ${Hs}`,l.fillText(n("BUILT WITH","\u4F7F\u7528\u6280\u8853"),60,150),l.fillStyle=p,l.font=`bold 58px ${Hs}`,of(l,r.stack.toUpperCase(),900).slice(0,2).forEach((we,ze)=>l.fillText(we,60,230+ze*72)),l.globalAlpha=t?1:Ga((pe-.6)/.5),l.fillStyle="#ffc98c",l.font=`bold 64px ${Gs}`,l.fillText("GitHub \u2197",60,430),l.globalAlpha=1}function y(){l.fillStyle="#14181a",l.fillRect(0,ln,Sn,Sg),l.fillStyle=p,l.fillRect(0,ln,Sn,4),l.fillStyle="#f3e9d6",l.font=`bold 32px ${Gs}`,l.textAlign="center",l.fillText(n("Enter / tap the board \u2192 GitHub \u2197","Enter\uFF0F\u9EDE\u770B\u677F \u2192 GitHub \u2197"),Sn/2,ln+44),l.textAlign="left"}function b(){l.font=`bold 28px ${Gs}`;let pe=l.measureText(r.title).width+36;l.fillStyle="rgba(20,24,26,.82)",l.fillRect(16,16,pe,48),l.fillStyle=p,l.fillRect(16,16,6,48),l.fillStyle="#f3e9d6",l.fillText(r.title,34,50)}function T(pe){if(f===!1){x(9);return}if(!f){l.fillStyle="#262b2d",l.fillRect(0,0,Sn,ln),l.fillStyle=p,l.globalAlpha=.35+.25*Math.sin(d*5),l.fillRect(60,ln/2-6,(Sn-120)*(d*.4%1),12),l.globalAlpha=1;return}let ve=f.height,we=(e.stops||[0]).map(We=>Math.min(We*ve,Math.max(0,ve-ln))),ze=we.length,Ee=bh/ze,oe=Math.min(ze-1,Math.floor(pe/Ee)),me;if(t)me=we[Math.floor(d/3)%ze];else{let We=pe-oe*Ee,U=we[oe===0?0:oe-1];me=U+(we[oe]-U)*_h(We/1.4)}l.drawImage(f,0,me,Sn,ln,0,0,Sn,ln),b()}let w={scroll:T,terminal:I,map:X,repos:se,minimap:Ie}[e.kind]||T;function I(pe){l.fillStyle="#0d1117",l.fillRect(0,0,Sn,ln),l.fillStyle="#161b22",l.fillRect(0,0,Sn,54),["#ff5f56","#ffbd2e","#27c93f"].forEach((Ee,oe)=>{l.fillStyle=Ee,l.beginPath(),l.arc(34+oe*28,27,9,0,7),l.fill()}),l.fillStyle="#8b949e",l.font=`24px ${Hs}`,l.fillText("nvim \u2014 neoquest",130,35),l.font=`30px ${Hs}`;let ve=(Ee,oe,me,We="#c9d1d9")=>{l.fillStyle="#484f58",l.fillText(String(oe).padStart(2),24,Ee),l.fillStyle=We,l.fillText(me,84,Ee)};l.fillStyle="#d2a8ff",l.fillText(n("Chapter 3 \xB7 Mission 2","\u7B2C 3 \u7AE0 \xB7 \u4EFB\u52D9 2"),84,110),l.fillStyle="#8b949e",l.fillText(n('Delete the word "slow" in one motion','\u7528\u4E00\u500B\u52D5\u4F5C\u522A\u6389 "slow"'),84,150);let we=pe>3.4;ve(230,1,"local speed = {"),ve(272,2,we?'  "fast",':'  "slow", "fast",'),ve(314,3,"}"),!we&&Math.floor(d*2)%2===0&&(l.fillStyle="rgba(201,209,217,.85)",l.fillRect(84+l.measureText('  "').width,248,l.measureText("s").width,32));let ze=pe<1.6?"":pe<2.4?"d":pe<3.4?"dw":"";if(l.fillStyle="#161b22",l.fillRect(0,ln-56,Sn,56),l.fillStyle="#8b949e",l.font=`26px ${Hs}`,l.fillText(we?"-- NORMAL --":"-- NORMAL --  "+ze,24,ln-20),we){let Ee=Ga((pe-3.4)/.4);l.globalAlpha=Ee,l.fillStyle="rgba(46,160,67,.18)",l.fillRect(84,360,700,90),l.strokeStyle="#2ea043",l.lineWidth=3,l.strokeRect(84,360,700,90),l.fillStyle="#3fb950",l.font=`bold 40px ${Hs}`,l.fillText(n("\u2713 Mission complete  +40 XP","\u2713 \u4EFB\u52D9\u5B8C\u6210  +40 XP"),110,418),l.globalAlpha=1}}let _=[[113.6,-22.5],[114.2,-26],[115,-30],[115.6,-33.5],[117.9,-35.1],[121,-33.8],[124,-32.9],[126,-32.3],[129,-31.6],[131.2,-31.5],[134.2,-32.8],[135.9,-34.8],[137.6,-33],[137.8,-35.5],[139.5,-35.9],[140.6,-38],[143.5,-38.8],[146.3,-39.1],[148.2,-37.8],[150,-37.5],[150.8,-34.2],[152.5,-32.4],[153.6,-28.6],[153.1,-25.5],[150.8,-22.6],[149.3,-21],[146.3,-19],[145.4,-15.2],[143.6,-14],[142.5,-10.7],[141.6,-13],[141.5,-16],[140.6,-17.5],[139.3,-17.3],[137.5,-16.2],[135.9,-15],[135.5,-14.4],[136.8,-12.2],[135,-12.2],[132.6,-11.5],[131,-12.2],[130.1,-13.1],[129.5,-14.9],[128.1,-15.2],[126.7,-13.9],[125.2,-14.6],[123.6,-16.3],[122.2,-17.9],[121.1,-19.5],[118.8,-20.3],[116.7,-20.6],[114.6,-21.8]],S=[[144.6,-40.7],[148.3,-40.9],[148.3,-42.2],[147,-43.6],[145.3,-42.4]],R=pe=>200+(pe-112)*15.5,E=pe=>40+(-10-pe)*13.6,N=new Path2D;for(let pe of[_,S])pe.forEach(([ve,we],ze)=>ze?N.lineTo(R(ve),E(we)):N.moveTo(R(ve),E(we))),N.closePath();let F=7,O=()=>(F=F*16807%2147483647)/2147483647,L=[["#e0b04a","Gold","\u91D1"],["#d0703c","Copper","\u9285"],["#a0645a","Iron ore","\u9435\u7926"]],D=[];for(;D.length<70;){let pe=200+O()*640,ve=40+O()*480;l.isPointInPath(N,pe,ve)&&D.push([pe,ve,Math.floor(O()*3),O()])}let k=[4,8,16].map(pe=>Array.from({length:pe*pe},(ve,we)=>[we%pe,Math.floor(we/pe),O()]));function X(pe){l.fillStyle="#10202a",l.fillRect(0,0,Sn,ln),l.save(),l.clip(N),l.fillStyle="#2a3a33",l.fillRect(0,0,Sn,ln);let ve=t?2:Math.min(2,Math.floor(pe/2.2)),we=t?9:pe-ve*2.2;for(let ze=0;ze<=ve;ze++){let Ee=[4,8,16][ze],oe=640/Ee;for(let[me,We,U]of k[ze]){let ee=ze<ve?1:_h((we-U*1.4)/.4);ee<=0||(l.globalAlpha=ee*(.25+.1*ze),l.strokeStyle="#8fb3a0",l.lineWidth=1.5,l.strokeRect(200+me*oe,40+We*oe*.75,oe,oe*.75))}}l.globalAlpha=1,l.restore(),l.strokeStyle="#c8d6cf",l.lineWidth=2.5,l.stroke(N);for(let[ze,Ee,oe,me]of D){let We=t?1:_h((pe-1.2-me*5)/.3);We<=0||(l.globalAlpha=We,l.fillStyle=L[oe][0],l.beginPath(),l.arc(ze,Ee,5+3*(1-We),0,7),l.fill())}l.globalAlpha=1,l.font=`26px ${Gs}`,L.forEach(([ze,Ee,oe],me)=>{l.fillStyle=ze,l.beginPath(),l.arc(840,330+me*44,9,0,7),l.fill(),l.fillStyle="#e2d8c6",l.fillText(n(Ee,oe),860,339+me*44)}),l.fillStyle="#9aa0a6",l.font=`24px ${Hs}`,l.fillText("z "+(4+ve)+" \xB7 "+n("vector tiles","\u5411\u91CF\u5716\u78DA"),760,470),b()}let $=(a||[]).map(pe=>[pe.title,(pe.stack||"").split("\xB7")[0].trim()]).slice(0,12);function se(pe){l.fillStyle="#161a1d",l.fillRect(0,0,Sn,ln);let ve=4,we=228,ze=120;$.forEach(([Ee,oe],me)=>{let We=t?1:Ga((pe-me*.4)/.5);if(We<=0)return;let U=36+me%ve*(we+14),ee=86+Math.floor(me/ve)*(ze+16)+(1-We)*60;l.globalAlpha=We,l.fillStyle="#232a2e",l.fillRect(U,ee,we,ze),l.fillStyle=p,l.fillRect(U,ee,we,4),l.fillStyle="#f3e9d6",l.font=`bold 24px ${Gs}`,l.fillText(of(l,Ee,we-28)[0],U+14,ee+44),l.fillStyle="#9aa0a6",l.font=`20px ${Hs}`,l.fillText(oe.slice(0,18),U+14,ee+92)}),l.globalAlpha=1,b()}let ae=o?.islands||[],te=ae.flatMap(pe=>pe.land),Le=Math.min(...te.map(pe=>pe[0])),Y=Math.max(...te.map(pe=>pe[0])),re=Math.min(...te.map(pe=>pe[1])),B=Math.max(...te.map(pe=>pe[1])),J=Math.min((Sn-120)/(Y-Le),(ln-100)/(B-re)),Q=pe=>60+(pe-Le)*J,Me=pe=>70+(pe-re)*J;function Ie(pe){l.fillStyle="#16303b",l.fillRect(0,0,Sn,ln);for(let Ee of ae)l.beginPath(),Ee.land.forEach(([oe,me],We)=>We?l.lineTo(Q(oe),Me(me)):l.moveTo(Q(oe),Me(me))),l.closePath(),l.fillStyle="#5f7d4e",l.fill(),l.strokeStyle="#d9cfa8",l.lineWidth=2,l.stroke();let[ve,we]=ae.map(Ee=>Ee.runway);ve&&we&&(l.setLineDash([10,10]),l.lineDashOffset=-d*30,l.strokeStyle="rgba(243,233,214,.7)",l.lineWidth=2,l.beginPath(),l.moveTo(Q(ve.x1),Me(ve.z)),l.quadraticCurveTo(Q((ve.x1+we.x0)/2+40),Me((ve.z+we.z)/2-30),Q(we.x0),Me(we.z)),l.stroke(),l.setLineDash([]));for(let Ee of o?.pads||[])l.fillStyle=Ee.colour,l.fillRect(Q(Ee.x)-4,Me(Ee.z)-4,8,8);let ze=s?.();if(ze){let Ee=8+4*Math.sin(d*4);l.fillStyle="rgba(236,122,60,.35)",l.beginPath(),l.arc(Q(ze.x),Me(ze.z),Ee+8,0,7),l.fill(),l.fillStyle="#ec7a3c",l.beginPath(),l.arc(Q(ze.x),Me(ze.z),8,0,7),l.fill()}l.fillStyle="#f3e9d6",l.font=`bold 30px ${Gs}`;for(let Ee of ae){let oe=Ee.land.map(We=>We[0]),me=Ee.land.map(We=>We[1]);l.fillText(Ee.name,Q(Math.max(...oe))+12,Me((Math.min(...me)+Math.max(...me))/2)+10)}b()}function Ue(){let pe=d%BS;pe<Ha?x(pe):pe<Ha+bh?w(pe-Ha):m(pe-Ha-bh),y(),h.needsUpdate=!0}return{canvas:c,texture:h,get playing(){return u},play(){d=0,g=1,v=-1,u=!0},stop(){u=!1},setImage(pe){f=pe,g=1},relabel(){g=1,v=-1},step(pe){if(!u)return!1;if(d+=pe,g+=pe,t){let ve=Math.floor(d/3);return ve===v?!1:(v=ve,Ue(),!0)}return g<1/30?!1:(g=0,Ue(),!0)}}}var Ws=3.2,Mh=3.3;function US(r,e,t){let n=[],i="";for(let s of e.split(" ")){let o=i?i+" "+s:s;r.measureText(o).width>t&&i?(n.push(i),i=s):i=o}return i&&n.push(i),n}function OS(r){let e=document.createElement("canvas");e.width=1024,e.height=600;let t=e.getContext("2d");t.fillStyle="#1f2427",t.fillRect(0,0,1024,600),t.fillStyle=r.colour,t.fillRect(0,0,22,600),t.fillRect(0,0,1024,10),t.fillStyle="#f3e9d6",t.font='bold 104px "Helvetica Neue",Arial,sans-serif',t.fillText(r.title,60,132,920),t.fillStyle="#e2d8c6",t.font='50px "Helvetica Neue",Arial,sans-serif',US(t,r.blurb,910).slice(0,3).forEach((i,s)=>t.fillText(i,60,230+s*66)),t.fillStyle=r.colour==="#2b2f33"?"#ffc98c":r.colour,t.font="bold 40px ui-monospace,Menlo,monospace",t.fillText(r.stack.toUpperCase(),60,480,920),t.fillStyle="#ffc98c",t.font='bold 36px "Helvetica Neue",Arial,sans-serif',t.fillText("GitHub \u2197",60,552);let n=new mi(e);return n.colorSpace=Ut,n.anisotropy=4,n}function zS(r){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#262b2d",t.fillRect(0,0,512,512),t.strokeStyle="#f3e9d6",t.lineWidth=10,t.setLineDash([34,22]),t.strokeRect(22,22,468,468),t.setLineDash([]),t.fillStyle=r.colour;for(let[i,s]of[[22,22],[430,22],[22,430],[430,430]])t.fillRect(i,s,60,60);t.textAlign="center",t.fillStyle="#f3e9d6",t.font='bold 74px "PingFang TC","Heiti TC",sans-serif',t.fillText("\u505C\u8ECA\u770B\u4ECB\u7D39",256,250),t.font='bold 40px "Helvetica Neue",Arial,sans-serif',t.fillText("STOP TO PREVIEW",256,310),t.font="bold 60px Arial",t.fillText("\u2191",256,150);let n=new mi(e);return n.colorSpace=Ut,n.anisotropy=4,n}function Tg(r,e,{boards:t={},base:n,...i}={}){let s=new kt({color:2238507,roughness:.6}),o=new kt({color:5988451,roughness:.5,metalness:.4}),a=0,c=e.map(l=>{let h=new Mt;h.position.set(l.x,0,l.z),r.add(h);let d=zS(l),u=new rt(new Mn(Ws,Ws).rotateX(-Math.PI/2),new kt({map:d,roughness:.8,emissive:16777215,emissiveMap:d,emissiveIntensity:0}));u.position.y=.018,u.receiveShadow=!0,h.add(u);let f=new Mn(Ws-.3,Ws-.3).rotateX(-Math.PI/2).translate(0,0,(Ws-.3)/2),g=new rt(f,new an({color:l.colour,transparent:!0,opacity:.6,depthWrite:!1}));g.position.set(0,.024,-(Ws-.3)/2),g.scale.z=.001,g.visible=!1,h.add(g);let v=OS(l),p=new kt({map:v,roughness:.55,emissive:16777215,emissiveMap:v,emissiveIntensity:0}),x=new rt(new $t(4.4,2.6,.14),[s,s,s,s,p,s]);x.position.set(0,2.15,-Mh),x.castShadow=x.receiveShadow=!0,h.add(x);for(let b of[-1.9,1.9]){let T=new rt(new $t(.12,.9,.12),o);T.position.set(b,.45,-Mh),T.castShadow=!0,h.add(T)}let m=t[l.repo],y=m&&wg(l,m,i);return{...l,group:h,fill:g,floor:u,front:p,face:v,board:x,cfg:m,player:y,live:!1,flash:0,loading:!1,rect:[l.x-2.25,l.x+2.25,l.z-Mh-.12,l.z-Mh+.12]}});return{list:c,at:(l,h)=>c.find(d=>Math.abs(l-d.x)<Ws/2-.15&&Math.abs(h-d.z)<Ws/2-.15),step(l,h,d,u,f){let g=!1;for(let v of c){v.cfg?.image&&!v.loading&&Math.hypot(u-v.x,f-v.z)<25&&(v.loading=!0,fetch(new URL(v.cfg.image,n)).then(x=>x.ok?x.blob():Promise.reject()).then(createImageBitmap).then(x=>v.player.setImage(x)).catch(()=>v.player.setImage(!1)));let p=!!v.player&&v===h&&(v.live||d);if(p!==v.live){v.live=p;let x=p?v.player.texture:v.face;v.front.map=v.front.emissiveMap=x,v.front.needsUpdate=!0,p?(v.player.play(),v.flash=1):v.player.stop(),v.front.emissiveIntensity=p?Math.max(.18,.55*a):.55*a,g=!0}v.live&&v.player.step(l)&&(g=!0),v.flash>0&&(v.flash=Math.max(0,v.flash-l/.3),v.fill.visible=v.flash>0,v.fill.scale.z=1,v.fill.material.opacity=.6*v.flash,g=!0)}return g},hit(l){let h=l.intersectObjects(c.map(d=>d.board),!1)[0];return h&&c.find(d=>d.board===h.object)},relabel(){for(let l of c)l.player?.relabel()},night(l){a=l;for(let h of c)h.front.emissiveIntensity=h.live?Math.max(.18,.55*l):.55*l,h.floor.material.emissiveIntensity=.35*l}}}var Ag={gradland:{kind:"scroll",image:"boards/gradland.webp",stops:[0,.18,.5],url:"https://gradland.au/",zh:"\u7D66\u5728\u6FB3\u6D32\u7684\u570B\u969B IT \u7562\u696D\u751F\u7684\u6C42\u8077\u5DE5\u5177\uFF1BAI \u5C65\u6B77\u5206\u6790\u6BCF\u6B21\u6539\u63D0\u793A\u8A5E\u90FD\u6703\u8DD1\u4E00\u7D44\u6A19\u8A3B\u597D\u7684\u6E2C\u8A66\u6848\u4F8B\u8A55\u5206\u3002"},"ann-hostel-ayutthaya":{kind:"scroll",image:"boards/ann-hostel-ayutthaya.webp",stops:[0,.19,.39,.74],url:"https://annhostelinayutthaya.vercel.app/en",zh:"\u623F\u5BA2\u53EF\u4EE5\u9023\u7E8C\u8A02\u597D\u5E7E\u665A\u7684\u5E8A\u4F4D\uFF1B\u8CC7\u6599\u5EAB\u7D04\u675F\u52A0\u4E0A\u540C\u6642\u6436\u8A02\u7684\u6E2C\u8A66\uFF0C\u4FDD\u8B49\u6700\u5F8C\u4E00\u5F35\u5E8A\u53EA\u6703\u7D66\u5176\u4E2D\u4E00\u500B\u4EBA\u3002"},rebuild_motor_studio_ecommerce:{kind:"scroll",image:"boards/rebuild_motor_studio_ecommerce.webp",stops:[0,.26,.47],url:"https://motor-studio-ecommerce.vercel.app/",blur:["a[href^='tel:']","a[href*='line.me']","img[alt='\u6C7D\u9580\u66F4\u65B0\u7D00\u9304']","img[alt*='CT125']"],hide:["footer"],hideSections:["THE MAKER","RIDER VOICES","\u2605"],blurText:"0\\d[\\d\\- ]{7,}|LINE|W\xFCrth|Honda|Snap-on",zh:"\u70BA\u53F0\u5317\u4E00\u9593\u6A5F\u8ECA\u884C\u505A\u7684\u624B\u6A5F\u512A\u5148\u7DB2\u7AD9\uFF0C\u91CD\u5BEB\u6210\u6709\u6E2C\u8A66\u7684 Next.js \u61C9\u7528\uFF0C\u5305\u542B\u9810\u7D04\u548C\u96F6\u4EF6\u5EAB\u5B58\u6D41\u7A0B\u3002"},"bank-rate-radar":{kind:"scroll",image:"boards/bank-rate-radar.webp",stops:[0,.3,.7],url:"https://pcvaw5j25zdp2wkfwloe6i66tq0xdivl.lambda-url.ap-southeast-2.on.aws/",zh:"\u5F9E\u6D88\u8CBB\u8005\u8CC7\u6599\u6B0A\uFF08CDR\uFF09API \u6293\u4E0B\u5168\u6FB3\u6D32\u9280\u884C\u7684\u623F\u8CB8\u548C\u5B58\u6B3E\u5229\u7387\uFF0C\u6BCF\u5929\u66F4\u65B0\uFF0C\u6BCF\u4E00\u6B21\u5229\u7387\u8B8A\u52D5\u90FD\u4FDD\u7559\u3002"},"devfolio-advisor":{kind:"scroll",image:"boards/devfolio-advisor.webp",stops:[0,.3,.55],url:"https://devfolio-advisor.vercel.app/demo",zh:"\u4E09\u4F4D AI \u9867\u554F\u6AA2\u8996\u4F60\u7684 GitHub \u4F5C\u54C1\u96C6\uFF0C\u6BCF\u4E00\u5247\u5EFA\u8B70\u90FD\u6703\u5C0D\u7167\u5B83\u5F15\u7528\u7684\u7A0B\u5F0F\u78BC\u6AA2\u67E5\u3002"},learnforge:{kind:"scroll",image:"boards/learnforge.webp",stops:[0,.28,.56],url:"https://learnforge-alpha.vercel.app/?lang=en",zh:"\u539F\u751F macOS \u5B78\u7FD2\u4EE3\u7406\uFF1A\u628A\u5DE5\u7A0B\u8CC7\u8A0A\u4F86\u6E90\u6574\u7406\u6210\u77E5\u8B58\u5361\u7247\uFF0C\u7528\u9593\u9694\u91CD\u8907\u8907\u7FD2\uFF0C\u524D\u9762\u9084\u6709\u4E00\u9053\u904E\u6FFE\u5783\u573E\u5167\u5BB9\u7684\u95DC\u5361\u3002"},"neoquest.nvim":{kind:"terminal",zh:"\u7528 12 \u7AE0\u4EFB\u52D9\u5B78 Neovim\uFF0C\u5728\u4F60\u81EA\u5DF1\u7684\u7DE8\u8F2F\u5668\u548C\u5916\u639B\u88E1\u6AA2\u67E5\u771F\u6B63\u7684\u7DE8\u8F2F\u3002"},ozexplore:{kind:"map",zh:"\u7528\u516C\u958B\u8CC7\u6599\u505A\u7684\u6FB3\u6D32\u7926\u5E8A\u8207\u63A1\u7926\u6B0A\u5730\u5716\uFF0C\u76F4\u63A5\u5F9E PostGIS \u7522\u751F\u5411\u91CF\u5716\u78DA\uFF0C\u901F\u5EA6\u5F88\u5FEB\u3002"},"Sheng-wei-Tsai":{kind:"repos",zh:"\u5176\u4ED6\u6211\u505A\u7684\u3001\u5B78\u7684\u3001\u4E0A\u7DDA\u7684\u6771\u897F\uFF0C\u90FD\u5728 GitHub\u3002"},"two-shores-portfolio":{kind:"minimap",zh:"\u9019\u500B\u4E16\u754C\u7684\u539F\u59CB\u78BC\uFF1ABlender \u8173\u672C\u3001Three.js \u548C cannon-es \u7269\u7406\u3002"}};var af=document.documentElement,wr=af.dataset.lang==="zh"?"zh":"en",ct=(r,e)=>wr==="zh"?e:r,Eg=[],Wa=r=>{Eg.push(r),r()};function lf(r){wr=r,af.dataset.lang=r,af.lang=r==="zh"?"zh-Hant":"en";try{localStorage.setItem("ride-lang",r)}catch{}Eg.forEach(e=>e())}lf(wr);var Ar=r=>document.getElementById(r),Tr=(r,e)=>[wn("span",{"data-l":"en"},r),wn("span",{"data-l":"zh"},e)];function wn(r,e={},...t){let n=document.createElement(r);for(let[i,s]of Object.entries(e))i==="style"?Object.assign(n.style,s):n.setAttribute(i,s);return n.append(...t),n}function Cg({onStart:r,sound:e}){let t=Ar("intro"),n=Ar("begin"),i=Ar("introsound"),s=()=>{i.textContent=e.muted?"\u{1F507}":"\u{1F50A}",i.setAttribute("aria-label",e.muted?"Sound off":"Sound on")};i.onclick=()=>{e.toggle(),s()},s();let o=0;return{progress(a){let c=Math.floor(Math.min(a,1)*100);c<=o||(o=c,n.replaceChildren(...Tr(`Loading ${c}%`,`\u8F09\u5165\u4E2D ${c}%`)))},ready(){t.classList.add("ready"),n.disabled=!1,n.replaceChildren(...Tr("Start","\u958B\u59CB")),n.focus();let a=()=>{n.onclick=null,window.removeEventListener("keydown",c),e.start(),t.classList.add("leaving"),setTimeout(()=>t.hidden=!0,500),r()},c=l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),a())};n.onclick=a,window.addEventListener("keydown",c)},fail(){t.classList.add("ready","failed"),n.hidden=!0,Ar("introfail").hidden=!1}}}function Rg({world:r,pads:e,stops:t,markers:n,player:i,travel:s,options:o}){let a=Ar("guide"),c=[...a.querySelectorAll("[data-tab]")],l=[...a.querySelectorAll("[data-page]")],h=Ar("mapcanvas"),d="home",u=0,f=null;function g(Y){d=Y;for(let re of c)re.setAttribute("aria-selected",String(re.dataset.tab===Y));for(let re of l)re.hidden=re.dataset.page!==Y;clearInterval(u),Y==="map"&&(te(),u=setInterval(te,200)),Y==="options"&&b()}function v(Y=d){f=document.activeElement,a.hidden=!1,g(Y),a.querySelector(`[data-tab="${Y}"]`).focus()}function p(){a.hidden=!0,clearInterval(u),(f?.focus?f:Ar("world")).focus()}let x=(Y,re,B)=>{p(),s(Y,re,B)};c.forEach(Y=>Y.onclick=()=>g(Y.dataset.tab)),a.querySelector(".shut").onclick=p,a.onclick=Y=>{Y.target===a&&p()},a.querySelectorAll("[data-goto]").forEach(Y=>Y.onclick=()=>g(Y.dataset.goto));let m=a.querySelector(".projects");for(let Y of e)m.append(wn("li",{},wn("span",{class:"dot",style:{background:Y.colour}}),wn("div",{},wn("b",{},Y.title),wn("small",{},Y.blurb)),Object.assign(wn("button",{},...Tr("Go","\u524D\u5F80")),{onclick:()=>x(Y.x,Y.z+2.6,Math.PI/2)}),wn("a",{class:"btn",href:Y.url,target:"_blank",rel:"noopener"},"GitHub \u2197")));for(let Y of t)m.append(wn("li",{},wn("span",{class:"dot"}),wn("div",{},wn("b",{},Y.title),wn("small",{},...Tr("On the street \xB7 ","\u8857\u4E0A\u7684\u5E97 \xB7 "),wn("span",{lang:"zh-Hant"},Y.name))),Object.assign(wn("button",{},...Tr("Go","\u524D\u5F80")),{onclick:()=>x(Y.x,Y.z+2.65,0)}),wn("a",{class:"btn",href:Y.link},...Tr("Details","\u4ECB\u7D39")," \u2197")));let y=[...a.querySelectorAll("[data-opt]")];function b(){for(let Y of y){let re=o[Y.dataset.opt];re.label&&(Y.textContent=re.label())}}y.forEach(Y=>Y.onclick=()=>{o[Y.dataset.opt].run(),b(),["respawn","reset"].includes(Y.dataset.opt)&&p()});let T=a.querySelector(".places");for(let Y of n)T.append(Object.assign(wn("button",{},Y.icon+" ",...Tr(Y.en,Y.zh)),{onclick:()=>x(...Y.at)}));let w={x0:-150,x1:166,z0:-82,z1:214},I=2.1,_=Math.cos(I),S=Math.sin(I),R=(w.x0+w.x1)/2,E=(w.z0+w.z1)/2,N=(Y,re)=>[(Y-R)*_-(re-E)*S,(Y-R)*S+(re-E)*_],F={s:1,ox:0,oy:0},O=null,L=null,D={clamp:(Y,re,B)=>Math.min(B,Math.max(re,Y))},k=(Y,re)=>{let[B,J]=N(Y,re);return[B*F.s+F.ox,J*F.s+F.oy]},X=(Y,re)=>{Y.beginPath(),re.forEach(([B,J],Q)=>Q?Y.lineTo(...k(B,J)):Y.moveTo(...k(B,J))),Y.closePath()},$=(Y,[re,B,J,Q])=>{X(Y,[[re,J],[B,J],[B,Q],[re,Q]]),Y.fill()},se=(Y,re,B)=>{Y.beginPath(),re.forEach(([J,Q],Me)=>Me?Y.lineTo(...k(J,Q)):Y.moveTo(...k(J,Q))),B&&Y.closePath(),Y.stroke()},ae=(()=>{let Y=r.islands[0].track?.ctrl??[],re=Y.length,B=[];for(let J=0;J<re;J++){let[Q,Me,Ie,Ue]=[Y[(J+re-1)%re],Y[J],Y[(J+1)%re],Y[(J+2)%re]];for(let pe=0;pe<6;pe++){let ve=pe/6;B.push([0,1].map(we=>.5*(2*Me[we]+(-Q[we]+Ie[we])*ve+(2*Q[we]-5*Me[we]+4*Ie[we]-Ue[we])*ve*ve+(-Q[we]+3*Me[we]-3*Ie[we]+Ue[we])*ve*ve*ve)))}}return B})();function te(){let Y=h.getBoundingClientRect(),re=Math.min(devicePixelRatio,2);if(!Y.width)return;h.width=Y.width*re,h.height=Y.height*re;let B=h.getContext("2d");B.setTransform(re,0,0,re,0,0);let J=r.islands.flatMap(ee=>[...ee.land,...ee.bank??[]]).map(([ee,fe])=>N(ee,fe)),Q=Math.min(...J.map(ee=>ee[0]))-12,Me=Math.max(...J.map(ee=>ee[0]))+12,Ie=Math.min(...J.map(ee=>ee[1]))-12,Ue=Math.max(...J.map(ee=>ee[1]))+12,pe=Math.min(Y.width/(Me-Q),Y.height/(Ue-Ie));F={s:pe,ox:(Y.width-(Me-Q)*pe)/2-Q*pe,oy:(Y.height-(Ue-Ie)*pe)/2-Ie*pe},B.fillStyle="#22414b",B.fillRect(0,0,Y.width,Y.height),B.strokeStyle="#2c5160",B.lineWidth=1;for(let ee=6;ee<Y.height;ee+=18){B.beginPath();for(let fe=0;fe<Y.width;fe+=6)B.lineTo(fe,ee+Math.sin(fe*.05)*2);B.stroke()}let[ve,we]=r.islands;B.strokeStyle="#d9c79a",B.lineWidth=Math.max(2,F.s*3),B.lineJoin="round",B.lineCap="round";for(let ee of[ve.land,we.land,we.bank])X(B,ee),B.stroke();B.fillStyle="#6f8f57",X(B,ve.land),B.fill(),B.save(),X(B,ve.land),B.clip(),B.strokeStyle="#55734a",B.lineWidth=F.s*30,se(B,ve.spine),B.strokeStyle="#41593b",B.lineWidth=F.s*14,se(B,ve.spine),B.restore(),B.fillStyle="#9a9a62",X(B,we.land),B.fill(),X(B,we.bank),B.fill(),we.beach&&(B.fillStyle="#e6d6a6",X(B,we.beach),B.fill()),ae.length&&(B.strokeStyle="#3b3d3f",B.lineWidth=Math.max(3,F.s*4.4),se(B,ae,!0),B.strokeStyle="#e8c23a",B.lineWidth=1,se(B,ae,!0));for(let ee of r.islands){B.fillStyle="#3b3d3f";for(let _e of ee.roads)$(B,_e);$(B,ee.strip),B.fillStyle="#b7ae9c";for(let _e of ee.paved??[])$(B,_e);let fe=ee.runway;B.fillStyle="#2e3133",$(B,[fe.x0,fe.x1,fe.z-3.5,fe.z+3.5]),$(B,fe.apron),B.strokeStyle="#e9e4d6",B.lineWidth=1,B.setLineDash([4,4]),se(B,[[fe.x0+3,fe.z],[fe.x1-3,fe.z]]),B.setLineDash([]),B.fillStyle="#c9c0ad";for(let _e of ee.blocks.slice(1))$(B,_e)}let ze=ve.runway,Ee=we.runway;B.strokeStyle="#f3e9d688",B.setLineDash([6,6]),B.lineWidth=1.5,B.beginPath(),B.moveTo(...k(ze.liftoff,ze.z)),B.bezierCurveTo(...k(ze.liftoff-30,ze.z),...k(Ee.touchdown-30,Ee.z),...k(Ee.touchdown,Ee.z)),B.stroke(),B.setLineDash([]),B.textAlign="center",B.fillStyle="#f3e9d6",B.font='bold 15px "PingFang TC","Helvetica Neue",sans-serif',B.fillText(ct("Taiwan","\u53F0\u7063"),...k(-130,48)),B.fillText(ct("Brisbane","\u6FB3\u6D32"),...k(108,74)),B.font='bold 12px "PingFang TC",sans-serif',B.fillText(ct("\u25B2 N","\u25B2 \u5317"),Y.width-30,22);for(let ee of e)B.save(),B.translate(...k(ee.x,ee.z)),B.rotate(Math.PI/4),B.fillStyle=ee.colour,B.fillRect(-4,-4,8,8),B.strokeStyle="#f3e9d6",B.lineWidth=1,B.strokeRect(-4,-4,8,8),B.restore();B.font='13px "Apple Color Emoji","PingFang TC",sans-serif',B.textBaseline="middle";for(let ee of n){let[fe,_e]=k(ee.at[0],ee.at[1]);B.fillStyle=ee===O?"#ffc98c":"#1c2124e0",B.beginPath(),B.arc(fe,_e,11,0,7),B.fill(),B.fillStyle="#f3e9d6",B.fillText(ee.icon,fe,_e+1)}let oe=O??L;if(oe){let ee=oe.zh?oe.icon+" "+ct(oe.en,oe.zh):"\u25A6 "+oe.title,fe=oe.at??[oe.x,oe.z],[_e,ue]=k(fe[0],fe[1]);B.font='bold 13px "PingFang TC","Helvetica Neue",sans-serif';let Ce=B.measureText(ee).width+16,P=D.clamp(_e,Ce/2+4,Y.width-Ce/2-4);B.fillStyle="#f3e9d6",B.fillRect(P-Ce/2,ue-38,Ce,22),B.fillStyle="#1c2124",B.fillText(ee,P,ue-27)}B.textBaseline="alphabetic";let{x:me,z:We,heading:U}=i();B.save(),B.translate(...k(me,We)),B.rotate(I-U),B.fillStyle="#ff7a45",B.strokeStyle="#fff",B.lineWidth=2,B.beginPath(),B.moveTo(10,0),B.lineTo(-6,7),B.lineTo(-3,0),B.lineTo(-6,-7),B.closePath(),B.fill(),B.stroke(),B.restore()}let Le=(Y,re,B,J,Q)=>{let[Me,Ie]=k(B,J);return Math.hypot(Me-Y,Ie-re)<Q};return h.onclick=Y=>{let re=h.getBoundingClientRect(),B=Y.clientX-re.left,J=Y.clientY-re.top,Q=n.find(Ie=>Le(B,J,Ie.at[0],Ie.at[1],13)),Me=!Q&&e.find(Ie=>Le(B,J,Ie.x,Ie.z,9));Q?x(...Q.at):Me&&x(Me.x,Me.z+2.6,Math.PI/2)},h.onpointermove=Y=>{let re=h.getBoundingClientRect(),B=Y.clientX-re.left,J=Y.clientY-re.top;O=n.find(Q=>Le(B,J,Q.at[0],Q.at[1],13))??null,L=O?null:e.find(Q=>Le(B,J,Q.x,Q.z,9))??null,h.style.cursor=O||L?"pointer":"default",te()},h.onpointerleave=()=>{O=L=null,te()},{open:v,close:p,get isOpen(){return!a.hidden},toggle(Y){!a.hidden&&d===Y?p():v(Y)}}}function cf(r,e,t){let n=!1;for(let i=0,s=r.length-1;i<r.length;s=i++){let[o,a]=r[i],[c,l]=r[s];a>t!=l>t&&e<o+(t-a)*(c-o)/(l-a)&&(n=!n)}return n}function Ig(r,e,t){let n=1e9;for(let i=0,s=r.length-1;i<r.length;s=i++){let[o,a]=r[s],[c,l]=r[i],h=c-o,d=l-a,u=Math.max(0,Math.min(1,((e-o)*h+(t-a)*d)/(h*h+d*d)));n=Math.min(n,Math.hypot(e-o-u*h,t-a-u*d))}return n}function VS(r,e,t,n){let i=n[0]-t[0],s=n[1]-t[1],o=Math.max(0,Math.min(1,((r-t[0])*i+(e-t[1])*s)/(i*i+s*s)));return Math.hypot(r-t[0]-o*i,e-t[1]-o*s)}var Pg=(r,e,t)=>{let n=Math.max(0,Math.min(1,(t-r)/(e-r)));return n*n*(3-2*n)};function Lg(r){let[e]=r.islands;function t(d,u){if(!cf(e.land,d,u))return 0;let f=e.spine,g=1e9;for(let m=0;m<f.length-1;m++)g=Math.min(g,VS(d,u,f[m],f[m+1]));let v=17*Math.exp(-((g/13)**2)),p=2.6*(Math.sin(d*.23+1.3)*Math.cos(u*.31)+.6*Math.sin(d*.41-u*.17)),x=Math.min(...e.flat.map(m=>Math.hypot(Math.max(m[0]-d,0,d-m[1]),Math.max(m[2]-u,0,u-m[3]))));return Math.max(0,(v+p*Math.min(1,v/6)+1.5)*Pg(10.5,20,Ig(e.land,d,u))*Pg(3,13,x))}let n=new Float32Array(6380);for(let d=0;d<116;d++)for(let u=0;u<55;u++)n[d*55+u]=t(-146+d*2,-58+u*2);function i(d,u){let f=Math.floor((d- -146)/2),g=Math.floor((u- -58)/2);if(f<0||g<0||f>=115||g>=54)return 0;let v=n[f*55+g],p=n[(f+1)*55+g],x=n[(f+1)*55+g+1],m=n[f*55+g+1];if(Math.max(v,p,x,m)<.05)return 0;let y=(d- -146)/2-f,b=(u- -58)/2-g;return y>=b?v+y*(p-v)+b*(x-p):v+y*(x-m)+b*(m-v)}let s=(d,u)=>Math.hypot(i(d+1,u)-i(d-1,u),i(d,u+1)-i(d,u-1))/2,o=r.islands.flatMap(d=>[d.land,d.bank].filter(Boolean)),a=r.islands.flatMap(d=>d.ride),c=r.islands.flatMap(d=>d.noride??[]);function l(d,u){return c.some(f=>d>f[0]&&d<f[1]&&u>f[2]&&u<f[3])?!1:a.some(f=>cf(f,d,u))?!0:o.some(f=>cf(f,d,u)&&Ig(f,d,u)>1.1)&&s(d,u)<1.5}return{height:i,rideable:l,tooSteep:(d,u)=>i(d,u)>.1&&s(d,u)>=1.5}}var cn=(r,e,t)=>new V(r,e,t),Sh=cn(-.36,1.1,0),GS=cn(-.27,1.6,0),HS=r=>({hip:cn(-.33,1.05,.11*r),knee:cn(0,.98,.205*r),ankle:cn(-.07,.53,.2*r),shoulder:cn(-.26,1.46,.2*r),elbow:cn(-.08,1.28,.28*r),hand:cn(.33,1.3,.31*r)}),WS=/^(Head|Ear|Nose|Eye|Brow|Smile|Frame|Bridge|Temple|Hair|Fringe|Crown|Side_hair|Cowlick)/,qS=/^(Tank|Neck|Shoulder|Sling)/,wh=[2.2,4,5.8,7.6],XS=.42,hf=(r,e,t)=>{let n=Math.min(1,Math.max(0,(t-r)/(e-r)));return n*n*(3-2*n)},qs=(r,e,t,n)=>r+(e-r)*(1-Math.exp(-t*n));function Ng(r,e,t,n){let i=e.clone().sub(r).normalize(),s=t.clone().addScaledVector(i,-t.dot(i)).normalize(),o=i.clone().cross(s);return n.makeBasis(i,s,o)}var uf=(r,e,t)=>{let n=e.clone().sub(r).normalize();return t.clone().addScaledVector(n,-t.dot(n)).normalize()};function Fg({bike:r,root:e,batch:t,levers:n,ground:i,bars:s}){let o=new Mt;o.name="Rider rig",r.add(o),r.updateWorldMatrix(!0,!0);let a=[];e.traverse(oe=>{oe.isMesh&&a.push(oe)});let c=oe=>a.filter(me=>oe(me.name)),l=new et;function h(oe,me,We,U,ee=o){let fe=new Mt;ee.add(fe),fe.position.copy(oe),fe.quaternion.setFromRotationMatrix(Ng(oe,me,We,l)),fe.updateWorldMatrix(!0,!1);for(let _e of U)fe.attach(_e);return t(fe,null),fe.traverse(_e=>{_e.isMesh&&(_e.castShadow=_e.receiveShadow=!0)}),fe}function d(oe,me,We,U,ee=1){oe.position.copy(me),oe.quaternion.setFromRotationMatrix(Ng(me,We,U,l)),oe.scale.set(ee,1,1)}let u=new Mt;o.add(u),u.position.copy(Sh),u.rotation.order="YZX";let f=new Mt;u.add(f),f.position.copy(GS).sub(Sh),f.rotation.order="YZX",o.updateWorldMatrix(!0,!0),c(oe=>WS.test(oe)).forEach(oe=>f.attach(oe)),t(f,null),c(oe=>qS.test(oe)).forEach(oe=>u.attach(oe)),t(u,f);let g=new Mt;o.add(g),c(oe=>/^Shorts_seat/.test(oe)).forEach(oe=>g.attach(oe)),t(g,null);for(let oe of[u,f,g])oe.traverse(me=>{me.isMesh&&(me.castShadow=me.receiveShadow=!0)});let v=cn(1,0,0),p=cn(0,-1,0),x=[1,-1].map(oe=>{let me=HS(oe),We=oe>0?"R":"L",U=Ce=>c(P=>Ce.test(P)&&P.endsWith("_"+We)),ee=cn(1,0,.25*oe),fe=cn(-.3,-1,.6*oe),_e=uf(me.hip,me.ankle,ee),ue=uf(me.shoulder,me.hand,fe);return{s:oe,j:me,kneePole:ee,elbowPole:fe,thigh:h(me.hip,me.knee,_e,U(/^Shorts_leg/)),shin:h(me.knee,me.ankle,_e,[...U(/^Knee/),...U(/^Shin/),...U(/^Sock/)]),foot:h(me.ankle,me.ankle.clone().add(v),p.clone().negate(),[...U(/^Shoe/),...U(/^Sole/)]),upper:h(me.shoulder,me.elbow,ue,U(/^Upper_arm/)),fore:h(me.elbow,me.hand,ue,[...U(/^Forearm/),...U(/^Hand/)]),thighLen:me.hip.distanceTo(me.knee),shinLen:me.knee.distanceTo(me.ankle),upperLen:me.shoulder.distanceTo(me.elbow),foreLen:me.elbow.distanceTo(me.hand),down:0,ankle:me.ankle.clone()}}),[m,y]=x;function b(oe,me,We,U=o){let ee=new Mt;ee.position.copy(oe),U!==o&&ee.position.sub(U.position),U.add(ee);let fe=new rt(new $t(...me).translate(...We),n);return fe.castShadow=!0,ee.add(fe),ee}let T=s??o,w=b(cn(.4,1.31,-.2),[.022,.018,.17],[0,0,-.085],T),I=b(cn(.4,1.31,.2),[.022,.018,.17],[0,0,.085],T),_=b(cn(-.1,.44,-.27),[.19,.02,.022],[.095,0,0]),S=b(cn(-.12,.43,.27),[.2,.02,.022],[.1,0,0]),R=cn(0,0,0),E=cn(0,0,0);function N(oe,me,We,U,ee,fe){let _e=oe.distanceTo(me),ue=1;_e>(We+U)*.999&&(ue=Math.min(fe,_e/((We+U)*.999)));let Ce=We*ue,P=U*ue;_e=Math.min(Math.max(_e,Math.abs(Ce-P)+1e-4),(Ce+P)*.9999);let M=R.copy(me).sub(oe).normalize(),q=uf(oe,me,ee),le=(Ce*Ce+_e*_e-P*P)/(2*Ce*_e),ge=Math.sqrt(Math.max(0,1-le*le));E.copy(oe).addScaledVector(M,Ce*le).addScaledVector(q,Ce*ge);let be=oe.clone().addScaledVector(M,_e);return{mid:E.clone(),end:be,bend:q,k:ue}}let F=1,O=-1,L=!0,D=0,k=0,X=0,$=0,se=0,ae=0,te=0,Le=0,Y=0,re=null,B=0,J=0,Q=0,Me=0,Ie=0,Ue=2,pe=0,ve=cn(0,0,0),we=cn(0,0,0);function ze(oe,me,We){return ve.set(oe,0,me),r.localToWorld(ve),ve.y=i.height(ve.x,ve.z)+.097+We,o.worldToLocal(we.copy(ve)).clone()}function Ee(oe,{speed:me,gas:We,steer:U,lean:ee=0,rise:fe=0}){pe+=oe;let _e=Math.abs(me),ue=oe?(me-B)/oe:0;B=me;let Ce=me<-.05||We<0&&_e<.05,P=!1;O<0&&(F<5&&We>0&&me>wh[F-1]?(L=!0,O=0):F>1&&me<wh[F-2]*.7&&(L=!1,O=0));let M=0,q=0;if(O>=0){O+=oe/XS;let de=O;M=hf(0,.25,de)*(1-hf(.72,1,de)),q=Math.sin(Math.PI*Math.min(1,Math.max(0,(de-.22)/.48)))*(L?1:-1),de>=.5&&!D&&(F+=L?1:-1,D=1,P=!0),de>=1&&(O=-1,D=0)}X=qs(X,Ce||_e<.3&&We<=0?1:M,18,oe);let le=F>1?wh[F-2]*.6:0,ge=wh[F-1]??10.5,be=Ce||_e<.3?.08:Math.min(1.15,Math.max(0,(_e-le)/(ge-le)))*(1-.55*M)+.08;k=qs(k,We<0&&me>.05?1:0,16,oe);let Te=!Ce&&(We<=0&&_e<.9||_e<.3)&&!(We>0&&_e>.5);y.down=qs(y.down,Ce||Te?1:0,9,oe),m.down=qs(m.down,Ce?1:0,9,oe),Ce&&($+=Math.max(0,-me)*oe/.72*Math.PI*2);for(let de of x){let{s:Qe,j:it}=de,ft=Qe<0,G=it.ankle.clone(),xe=ft?q*.4:-.22*k;G.y+=ft?q>0?.06*q:.035*q:-.03*k;let ne=G,Ne=xe;if(de.down>.001){let qe=-.04,Ge=0;if(Ce){let dt=$+(ft?0:Math.PI);qe=-.06-.17*Math.cos(dt),Ge=Math.max(0,-Math.sin(dt))*.08}let Tt=ze(qe,.4*Qe,Ge);ne=G.lerp(Tt,de.down),Ne=xe*(1-de.down)}let Se=it.hip,he=N(Se,ne,de.thighLen,de.shinLen,de.kneePole,1.28);d(de.thigh,Se,he.mid,he.bend,he.k),d(de.shin,he.mid,he.end,he.bend,he.k),de.foot.position.copy(he.end),de.foot.rotation.set(0,0,Ne)}_.rotation.z=q>0?.4*q:.3*q,S.rotation.z=-.25*k;let ie=ut.clamp(ue*.028,-.32,.16);ae+=((ie-se)*70-ae*9)*oe,se+=ae*oe,te=qs(te,Ce?-.42:0,5,oe),Y=qs(Y,Ce?-.1:-se*.6,8,oe);let ce=hf(1,3.5,_e);J=qs(J,ee*(.22*ce-.45*(1-ce)),6,oe),oe&&(Me+=(-Q*170-Me*10-fe*9)*oe+(Math.random()-.5)*_e*.02*oe*60,Q=ut.clamp(Q+Me*oe,-.035,.035));let Pe=Math.sin(pe*1.8)*.014*(1-ce);_e<.2&&!Ce?(Ue-=oe)<=0&&(Ie=Ie?0:[-.75,.6,-.35,.8][Math.floor(Math.random()*4)],Ue=Ie?1+Math.random():2+Math.random()*3):Ie=0,Le=qs(Le,Ce?-1.15:U*.4+Ie,Ce||Ie?4:6,oe),u.position.y=Sh.y+Q,u.rotation.set(J,te,se+Pe),f.rotation.set(-(ee+J)*.7,Le,Y-Pe*.5),u.updateMatrix();for(let de of x){let{s:Qe,j:it}=de,ft=it.shoulder.clone().sub(Sh).applyMatrix4(new et().makeRotationFromEuler(u.rotation)).add(u.position),G=Qe<0?X:k,xe=it.hand.clone();xe.x-=.025*G,s&&xe.sub(s.position).applyQuaternion(s.quaternion).add(s.position);let ne=N(ft,xe,de.upperLen,de.foreLen,de.elbowPole,1.12);d(de.upper,ft,ne.mid,ne.bend,ne.k),d(de.fore,ne.mid,ne.end,ne.bend,ne.k)}w.rotation.y=.34*X,I.rotation.y=-.34*k;let ke=[y.down,m.down,se,ae,te,Le,Y,X,k,q,J,Q,s?.quaternion.y??0].map(de=>de.toFixed(3)).join(),Ae=ke!==re;return re=ke,{busy:Ae,clunk:P,rpm:be,gear:F,drive:1-.85*M,brake:k,lean:-.13*(y.down-m.down)}}return{update:Ee,get gear(){return F},get shifting(){return O>=0}}}var Yt=1024;function Dg(r,e,t,n){let{x0:i,x1:s,z0:o,z1:a}=t,c=new ii(i,s,-o,-a,.1,400);c.position.set(0,200,0),c.rotation.x=-Math.PI/2,c.updateMatrixWorld();let l=new fn({vertexShader:`varying float vY;
   void main(){
    vec4 w=vec4(position,1.);
    #ifdef USE_INSTANCING
     w=instanceMatrix*w;
    #endif
    w=modelMatrix*w;vY=w.y;gl_Position=projectionMatrix*viewMatrix*w;
   }`,fragmentShader:`varying float vY;
   void main(){float h=clamp(vY,0.,255.);gl_FragColor=vec4(floor(h)/255.,fract(h),0.,1.);}`,side:nn}),h=new Bn(Yt,Yt),d={override:e.overrideMaterial,target:r.getRenderTarget(),shadow:r.shadowMap.autoUpdate,bg:e.background,fog:e.fog,clear:r.getClearColor(new je),alpha:r.getClearAlpha()},u=n.filter(y=>y.visible);u.forEach(y=>y.visible=!1),Object.assign(e,{overrideMaterial:l,background:null,fog:null}),r.shadowMap.autoUpdate=!1,r.setRenderTarget(h),r.setClearColor(0,0),r.clear(),r.render(e,c);let f=new Uint8Array(Yt*Yt*4);r.readRenderTargetPixels(h,0,0,Yt,Yt,f),Object.assign(e,{overrideMaterial:d.override,background:d.bg,fog:d.fog}),r.shadowMap.autoUpdate=d.shadow,r.setRenderTarget(d.target),r.setClearColor(d.clear,d.alpha),u.forEach(y=>y.visible=!0),h.dispose(),l.dispose();let g=new Float32Array(Yt*Yt);for(let y=0;y<Yt*Yt;y++)g[y]=f[y*4]+f[y*4+1]/255;let v=1,p=new Float32Array(Yt*Yt);for(let[y,b,T]of[[g,p,1],[p,g,Yt]])for(let w=0;w<Yt*Yt;w++){let I=T===1?w%Yt:Math.floor(w/Yt),_=y[w];for(let S=-v;S<=v;S++)I+S<0||I+S>=Yt||(_=Math.min(_,y[w+S*T]));b[w]=_}function x(y,b){let T=Math.floor((y-i)/(s-i)*Yt),w=Math.floor((a-b)/(a-o)*Yt);return T<0||w<0||T>=Yt||w>=Yt?0:g[w*Yt+T]}function m(y,b,T,w,I,_){let S=Math.sin(w),R=Math.cos(w),E=Math.tan(I);for(let N=.4;N<46;N+=N<8?.25:.6){let F=x(y+S*N,T+R*N)-b;F>0&&(E=Math.max(E,F/N))}return Math.min(_,Math.atan(E)+(E>Math.tan(I)?.05:0))}return{height:x,clearAngle:m}}function Bg(r,e,t,n,i,s=0){r=r.toNonIndexed(),s&&r.rotateZ(s),r.translate(e,t,n);let o=new je(i),a=r.attributes.position.count,c=new Float32Array(a*3);for(let l=0;l<a;l++)c.set([o.r,o.g,o.b],l*3);return r.setAttribute("color",new Xt(c,3)),r.deleteAttribute("uv"),r}var Jt=(r,e,t,n,i,s,o,a)=>Bg(new $t(r,e,t),n,i,s,o,a),Th=(r,e,t,n,i,s)=>Bg(new us(r,e,4),t,n,i,s),YS={tabby:["#d9893b","#a8551f","#f3dcc0"],calico:["#f2ece2","#d27a33","#2b2522"],tuxedo:["#242222","#242222","#f4f1ea"],grey:["#8d8c8a","#5f5e5c","#dcdad5"]},jS={tan:["#c99a5c","#2a2420","#ecd6b0"],black:["#2a2725","#1d1b1a","#c9a678"],white:["#efe8da","#c58a4a","#f7f2e8"]};function ZS(r,e){let[t,n,i]=e,s="#1b1a18",o=[],a=[[],[]],c=[];if(r==="cat"){o.push(Jt(.46,.18,.2,0,.27,0,t),Jt(.3,.05,.16,-.02,.18,0,i),Jt(.09,.181,.205,.06,.27,0,n),Jt(.09,.181,.205,-.12,.27,0,n)),o.push(Jt(.18,.16,.18,.29,.4,0,t),Jt(.07,.06,.12,.39,.36,0,i),Jt(.012,.03,.03,.381,.43,-.05,s),Jt(.012,.03,.03,.381,.43,.05,s)),o.push(Th(.045,.08,.28,.51,-.055,n),Th(.045,.08,.28,.51,.055,n));for(let[m,y,b]of[[.15,-.065,0],[-.16,.065,0],[.15,.065,1],[-.16,-.065,1]])a[b].push(Jt(.055,.2,.055,m,.1,y,b?i:t),Jt(.06,.03,.07,m+.01,.015,y,i));c.push(Jt(.04,.04,.36,0,0,0,n))}else{o.push(Jt(.62,.24,.25,0,.43,0,t),Jt(.42,.06,.2,0,.31,0,i),Jt(.2,.24,.27,.22,.47,0,t)),o.push(Jt(.22,.2,.2,.42,.62,0,t),Jt(.13,.1,.12,.56,.57,0,i),Jt(.03,.04,.06,.63,.6,0,s)),o.push(Jt(.012,.035,.035,.531,.66,-.06,s),Jt(.012,.035,.035,.531,.66,.06,s)),o.push(Th(.05,.12,.4,.77,-.065,n===t?t:n),Th(.05,.12,.4,.77,.065,n===t?t:n));for(let[m,y,b]of[[.22,-.08,0],[-.22,.08,0],[.22,.08,1],[-.22,-.08,1]])a[b].push(Jt(.08,.32,.08,m,.16,y,t),Jt(.09,.04,.1,m+.01,.02,y,i));c.push(Jt(.05,.05,.3,0,0,0,t))}let l=new kt({vertexColors:!0,roughness:.85,flatShading:!0}),h=m=>{let y=new rt(So(m),l);return y.castShadow=!0,y.receiveShadow=!0,y},d=new Mt,u=new Mt,f=h(a[0]),g=h(a[1]),v=h(o),p=new Mt,x=h(c);return x.position.set(0,0,0),x.rotation.y=Math.PI/2,x.position.x=-.15,p.add(x),p.position.set(r==="cat"?-.22:-.3,r==="cat"?.32:.52,0),u.add(v,p),d.add(u,f,g),{root:d,torso:u,legA:f,legB:g,tail:p}}var KS=[["cat","tabby",-31,1.4],["cat","tuxedo",-12,1.3],["dog","tan",2,5.2],["cat","grey",-96,13.6],["dog","black",-92,22.3],["cat","calico",-112,-9],["dog","white",-8,9.4],["dog","tan",-56,24],["cat","tabby",26,18],["cat","calico",-74,26],["dog","black",22,8.5],["cat","grey",-58,13],["dog","white",121,128],["cat","tuxedo",35,129.5],["dog","tan",96,118.6]];function Ug({scene:r,ground:e,free:t}){let n=new Mt;n.name="Strays",r.add(n);let i=[];for(let[c,l,h,d]of KS){let u=h,f=d;for(let p=0;!t(u,f)&&p<6;p+=.5)for(let x=0;x<6.28&&!t(u,f);x+=.5)u=h+Math.cos(x)*p,f=d+Math.sin(x)*p;if(!t(u,f))continue;let g=ZS(c,(c==="cat"?YS:jS)[l]);n.add(g.root);let v=c==="cat";i.push({...g,cat:v,home:[u,f],x:u,z:f,y:0,vx:0,vz:0,vy:0,heading:Math.random()*6.28,state:"sit",timer:1+Math.random()*4,target:null,gait:Math.random()*6,r:v?.22:.32,walk:v?.55:.75,run:v?2.6:2.2,roam:v?3.5:5,seed:Math.random()*100}),g.root.position.set(u,e.height(u,f),f)}let s=c=>{for(let l=0;l<8;l++){let h=Math.random()*6.28,d=Math.random()*c.roam,u=c.home[0]+Math.cos(h)*d,f=c.home[1]+Math.sin(h)*d;if(t(u,f))return[u,f]}return c.home};function o(c,l,h,d){let u=Math.cos(h),f=-Math.sin(h),g=d<-.02?-1:1,v=null;for(let p of i){let x=p.x-c,m=p.z-l,y=(x*u+m*f)*g,b=Math.abs(x*f-m*u);if(y>0&&y<6&&b<.55+p.r){let T=y-(g>0?.8:.75)-p.r;(v===null||T<v)&&(v=T)}}return v}function a(c,{x:l,z:h},d,u,f,g){if(!c)return!1;let v=!1,p=Math.cos(u),x=-Math.sin(u);for(let m of i){let y=m.x-l,b=m.z-h,T=Math.hypot(y,b);if(T>40&&m.state!=="flee")continue;v=!0,m.timer-=c;let w=d>1.2&&T<5&&y*p+b*x>0,I=f>0&&T<2.6;(w||I)&&m.state!=="flee"&&(m.state="flee",m.timer=1.2+Math.random()*.8,m.cat&&m.y<.01&&(m.vy=1.6)),m.timer<=0&&(m.state==="flee"||m.state==="walk"||m.state==="visit"?(m.state="sit",m.timer=2+Math.random()*5):!m.cat&&T<6&&Math.abs(d)<.2&&Math.random()<.5?(m.state="visit",m.timer=4):(m.state="walk",m.target=s(m),m.timer=6));let _=0,S=0;if(m.state==="flee"){let re=m.run/Math.max(T,.01);_=y*re,S=b*re}else if(m.state==="walk"){let re=m.target[0]-m.x,B=m.target[1]-m.z,J=Math.hypot(re,B);J<.3?m.timer=0:(_=re/J*m.walk,S=B/J*m.walk)}else m.state==="visit"&&T-1.9>.1&&(_=-y/T*m.walk,S=-b/T*m.walk);for(let re of i){if(re===m)continue;let B=m.x-re.x,J=m.z-re.z,Q=Math.hypot(B,J),Me=m.r+re.r+.15;Q<Me&&Q>1e-4&&(_+=B/Q*(Me-Q)*6,S+=J/Q*(Me-Q)*6)}let R=m.state==="flee"?9:3;m.vx+=ut.clamp(_-m.vx,-R*c,R*c),m.vz+=ut.clamp(S-m.vz,-R*c,R*c);let E=ut.clamp(y*p+b*x,-.75,.8),N=l+p*E,F=h+x*E,O=m.x-N,L=m.z-F,D=Math.hypot(O,L),k=.42+m.r;if(D<k){let re=D>1e-4?O/D:-x,B=D>1e-4?L/D:p;m.x=N+re*k,m.z=F+B*k,m.vx=re*1.6+p*d*.5,m.vz=B*1.6+x*d*.5,m.y<.01&&(m.vy=1.3),m.state="flee",m.timer=1}let X=m.x+m.vx*c,$=m.z+m.vz*c;t(X,$)?(m.x=X,m.z=$):t(X,m.z)?(m.x=X,m.vz*=-.3):t(m.x,$)?(m.z=$,m.vx*=-.3):(m.vx*=-.4,m.vz*=-.4,m.state==="walk"&&(m.timer=0)),m.vy-=9.8*c,m.y=Math.max(0,m.y+m.vy*c),m.y===0&&(m.vy=0);let se=Math.hypot(m.vx,m.vz);if(se>.08)m.heading+=Math.atan2(Math.sin(Math.atan2(-m.vz,m.vx)-m.heading),Math.cos(Math.atan2(-m.vz,m.vx)-m.heading))*Math.min(1,c*8);else if(m.state==="visit"){let re=Math.atan2(-(h-m.z),l-m.x);m.heading+=Math.sin(re-m.heading)*Math.min(1,c*3)}m.gait+=c*(se*(m.cat?14:11));let ae=Math.min(se/m.walk,1.6)*(m.cat?.05:.07),te=Math.min(se/m.walk,1.4)*(m.cat?.025:.035);m.legA.position.set(Math.sin(m.gait)*ae,Math.max(0,Math.cos(m.gait))*te,0),m.legB.position.set(-Math.sin(m.gait)*ae,Math.max(0,-Math.cos(m.gait))*te,0);let Le=m.state==="sit"||m.state==="visit"&&se<.1,Y=g+m.seed;m.torso.rotation.z=ut.damp(m.torso.rotation.z,Le?.32:0,6,c),m.torso.position.y=ut.damp(m.torso.position.y,Le?m.cat?-.06:-.1:Math.abs(Math.sin(m.gait))*.012,6,c),m.tail.rotation.set(0,m.cat?Math.sin(Y*1.3)*.45:Math.sin(Y*(m.state==="visit"?16:6))*.6,m.cat?-.9-Math.sin(Y*.7)*.2:-1.1),m.root.position.set(m.x,e.height(m.x,m.z)+m.y,m.z),m.root.rotation.y=m.heading}return v}return{group:n,list:i,ahead:o,step:a}}var Vg="two-shores:race-top5",$S=1.1,qa=[-26,9],JS=new URLSearchParams(location.search).get("api")??"https://api.byhenrytsai.com",Ah=r=>/^[A-Z]{2}$/.test(r)&&r!=="XX"?String.fromCodePoint(...[...r].map(e=>127462+e.charCodeAt(0)-65)):"\u{1F3F3}",df=r=>{try{return new Intl.DisplayNames([ct("en","zh-Hant")],{type:"region"}).of(r)}catch{return r}};async function Og(r,e){let t=await fetch(JS+r,e?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}:{});if(!t.ok)throw new Error(t.status+" "+await t.text());return t.json()}function QS(r){let e=r.length,t=[];for(let n=0;n<e;n++){let i=r[(n+e-1)%e],s=r[n],o=r[(n+1)%e],a=r[(n+2)%e];for(let c=0;c<12;c++){let l=c/12;t.push([0,1].map(h=>.5*(2*s[h]+(-i[h]+o[h])*l+(2*i[h]-5*s[h]+4*o[h]-a[h])*l*l+(-i[h]+3*s[h]-3*o[h]+a[h])*l*l*l)))}}return t}var ew=r=>`${Math.floor(r/60)}:${(r%60).toFixed(2).padStart(5,"0")}`,zg=()=>{try{let r=JSON.parse(localStorage.getItem(Vg));return Array.isArray(r)?r.filter(e=>typeof e?.t=="number"):[]}catch{return[]}};function kg(r,e,t,n){let i=document.createElement("canvas");i.width=i.height=r;let s=i.getContext("2d"),o=r/e;for(let c=0;c<e;c++)for(let l=0;l<e;l++)s.fillStyle=(c+l)%2?t:n,s.fillRect(c*o,l*o,o,o);let a=new mi(i);return a.colorSpace=Ut,a}var Er=(r,e,t)=>{let n=document.createElement(r);return e&&(n.style.cssText=e),t&&(n.textContent=t),n};function Gg({scene:r,world:e,ground:t,host:n,say:i,moveTo:s}){let o=e.islands[0].track,a=QS(o.ctrl),c=a.length,l=o.start*12,h=3,d=U=>{let ee=a[(U+c-1)%c],fe=a[(U+1)%c],_e=Math.hypot(fe[0]-ee[0],fe[1]-ee[1]);return[(fe[0]-ee[0])/_e,(fe[1]-ee[1])/_e]},u=0;for(let U=0;U<c;U++){let ee=a[U],fe=a[(U+1)%c];u+=ee[0]*fe[1]-fe[0]*ee[1]}let f=U=>{let[ee,fe]=d(U);return u>0?[fe,-ee]:[-fe,ee]},g=new Mt;g.position.set(qa[0],t.height(...qa)+.025,qa[1]),r.add(g);let v=new rt(new Mn(2.6,2.6),new kt({map:kg(256,8,"#1d1f22","#f1ece0"),roughness:.8}));v.rotation.x=-Math.PI/2,v.receiveShadow=!0,g.add(v);let p=new rt(new Mn(2.6,2.6),new an({color:15254074,transparent:!0,opacity:.55,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.006,p.scale.set(1,.001,1),g.add(p);let x=new rt(new hs(.035,.035,2.2,6),new kt({color:9277324}));x.position.set(1.2,1.1,-1.2),x.castShadow=!0,g.add(x);let m=new rt(new Mn(.7,.46),new kt({map:kg(64,4,"#1d1f22","#f1ece0"),side:nn}));m.position.set(1.55,1.95,-1.2),g.add(m);let y=document.createElement("canvas");y.width=512,y.height=440;let b=new mi(y);b.colorSpace=Ut;let T=new Mt,[w,I]=a[l],[_,S]=f(l),[R,E]=d(l),N=w-_*5.4+R*4,F=I-S*5.4+E*4;T.position.set(N,t.height(N,F),F),T.rotation.y=Math.atan2(_,S);let O=new rt(new Mn(4.2,3.61),new an({map:b,toneMapped:!1}));O.position.y=3.25,T.add(O);let L=new rt(new $t(4.4,3.81,.12),new kt({color:2898485}));L.position.set(0,3.25,-.07),L.castShadow=!0,T.add(L);for(let U of[-1.8,1.8]){let ee=new rt(new $t(.12,1.4,.12),new kt({color:7172204}));ee.position.set(U,.7,-.07),ee.castShadow=!0,T.add(ee)}r.add(T);let D=null;function k(U=-1){let ee=y.getContext("2d"),fe=D?D.top:zg();ee.fillStyle="#183029",ee.fillRect(0,0,512,440),ee.strokeStyle="#e8c23a",ee.lineWidth=8,ee.strokeRect(8,8,496,424),ee.fillStyle="#f3e9d6",ee.textAlign="center",ee.font='bold 44px "PingFang TC","Heiti TC",sans-serif',ee.fillText("\u74B0\u53F0\u8CFD\u8ECA \u6392\u884C\u699C",256,68),ee.font='21px "Helvetica Neue",sans-serif',ee.fillStyle="#c9bfa6",ee.fillText(D?"ROUND-TAIWAN \xB7 WORLD TOP 5":"ROUND-TAIWAN \xB7 TOP 5 ON THIS DEVICE",256,102);for(let _e=0;_e<5;_e++){let ue=158+_e*48,Ce=fe[_e];_e===U&&(ee.fillStyle="#e8c23a40",ee.fillRect(30,ue-36,452,46)),ee.fillStyle=_e===0&&Ce?"#e8c23a":"#f3e9d6",ee.font="bold 38px ui-monospace,Menlo,monospace",ee.textAlign="left",ee.fillText(`${_e+1}.`,48,ue),Ce?.cc&&(ee.font='34px "Apple Color Emoji","Segoe UI Emoji",sans-serif',ee.fillText(Ah(Ce.cc),112,ue),ee.font="bold 24px ui-monospace,Menlo,monospace",ee.fillText(Ce.cc==="XX"?"":Ce.cc,160,ue-4)),ee.font="bold 38px ui-monospace,Menlo,monospace",ee.textAlign="right",ee.fillText(Ce?`${Ce.t.toFixed(2)} s`:"\u2014",462,ue)}if(D){ee.textAlign="center",ee.fillStyle="#c9bfa6",ee.font='22px "PingFang TC","Helvetica Neue",sans-serif';let _e=D.country,ue=_e==="XX"?"\u4F60\u7684\u570B\u5BB6 Your country":`${Ah(_e)} ${df(_e)}`;ee.fillText(D.best?`${ue} \u6700\u4F73 best ${D.best.t.toFixed(2)} s`:`${ue}\uFF1A\u9084\u6C92\u6709\u7D00\u9304 \xB7 no laps yet`,256,412)}b.needsUpdate=!0}let X=()=>Og("/api/leaderboard").then(U=>{D=U,k()}).catch(U=>console.warn("leaderboard offline:",U.message));X(),k();let $='position:absolute;left:50%;transform:translateX(-50%);z-index:5;font-family:"PingFang TC","Helvetica Neue",sans-serif',se=Er("div",$+";top:34%;background:#f8f4eb;border:1px solid #78786c;border-top:4px solid #e8c23a;border-radius:8px;padding:18px 22px;text-align:center;box-shadow:0 8px 30px #0005;color:#263830;min-width:280px");se.setAttribute("role","dialog"),se.hidden=!0;let ae=Er("button","background:#25483e;color:#fff5dc;border-color:#557467;margin-right:8px"),te=Er("button",""),Le=Er("div","font-size:20px;font-weight:600;margin-bottom:6px"),Y=Er("div","font-size:13px;margin-bottom:14px");se.append(Le,Y,ae,te),Wa(()=>{se.setAttribute("aria-label",ct("Race","\u74B0\u53F0\u8CFD\u8ECA")),ae.textContent=ct("Start (E)","\u958B\u59CB (E)"),te.textContent=ct("No (Esc)","\u4E0D\u8981 (Esc)"),Le.textContent=ct("\u{1F3C1} Race round Taiwan?","\u{1F3C1} \u8981\u958B\u59CB\u74B0\u53F0\u8CFD\u8ECA\u55CE\uFF1F"),Y.textContent=ct("One lap of the island \xB7 the best 5 times go on the board","\u7E5E\u5CF6\u4E00\u5708 \xB7 \u524D 5 \u540D\u4E0A\u6392\u884C\u699C")});let re=Er("div",$+";top:28%;font-size:88px;font-weight:800;color:#fff5dc;text-shadow:0 4px 18px #000a;pointer-events:none;white-space:nowrap");re.hidden=!0;let B=Er("div",$+";top:120px;background:#1c2124e6;color:#f3e9d6;padding:8px 16px;border-radius:20px;font:600 18px ui-monospace,Menlo,monospace;pointer-events:none");B.hidden=!0,n.append(se,re,B);let J="idle",Q=0,Me=!0,Ie=0,Ue=0,pe=0,ve=0,we=0,ze=(U,ee,fe,_e)=>{let ue=fe,Ce=1e9;for(let P=-_e;P<=_e;P++){let M=(fe+P+c)%c,q=(a[M][0]-U)**2+(a[M][1]-ee)**2;q<Ce&&(Ce=q,ue=M)}return[ue,Math.sqrt(Ce)]};function Ee(){se.hidden=!0,J="count",Ue=3.4,Ie=0,ve=0,pe=(l-h+c)%c,X();let[U,ee]=a[pe],[fe,_e]=d(pe);s(U,ee,Math.atan2(-_e,fe)),re.style.fontSize="88px",re.hidden=!1,B.hidden=!1,B.textContent="\u23F1 0:00.00"}function oe(){se.hidden=!0,J="idle"}function me(U){J="idle",re.hidden=!0,B.hidden=!0,se.hidden=!0,U&&i(U,2600)}function We(){let U={t:+Ie.toFixed(2),at:Date.now()},ee=[...zg(),U].sort((ue,Ce)=>ue.t-Ce.t),fe=ee.indexOf(U);try{localStorage.setItem(Vg,JSON.stringify(ee.slice(0,5)))}catch{}D||k(fe<5?fe:-1),J="done",we=4.5,re.style.fontSize="54px",re.textContent=`\u{1F3C1} ${U.t.toFixed(2)} s`,re.hidden=!1;let _e=()=>{i(fe===0?ct("\u{1F3C6} New record!","\u{1F3C6} \u65B0\u7D00\u9304\uFF01"):fe<5?ct(`No. ${fe+1} on the board`,`\u7B2C ${fe+1} \u540D`):ct("Finished. Have another go?","\u5B8C\u6210\uFF01\u518D\u8A66\u4E00\u6B21\uFF1F"),4200)};Og("/api/times",{t:U.t}).then(ue=>{D=ue,k(ue.rank<=5?ue.rank-1:-1);let Ce=ue.country,P=Ce==="XX"?"":" \xB7 "+ct(`${Ah(Ce)} No. ${ue.countryRank} in ${df(Ce)}`,`${Ah(Ce)} ${df(Ce)}\u7B2C ${ue.countryRank} \u540D`);i(ue.rank===1?ct("\u{1F3C6} World record!","\u{1F3C6} \u4E16\u754C\u7B2C\u4E00\uFF01")+P:ct(`\u{1F30F} World No. ${ue.rank}`,`\u{1F30F} \u4E16\u754C\u7B2C ${ue.rank} \u540D`)+P,5200)}).catch(()=>{D&&k(),_e()})}return ae.onclick=Ee,te.onclick=oe,{rect:(()=>{let U=T.rotation.y,ee=2.2*Math.abs(Math.cos(U))+.1,fe=2.2*Math.abs(Math.sin(U))+.1;return[N-ee,N+ee,F-fe,F+fe]})(),board:y,get racing(){return J==="count"||J==="race"},get frozen(){return J==="count"||J==="ask"},key(U){return J==="ask"?U==="e"||U==="enter"?(Ee(),!0):U==="escape"?(oe(),!0):["w","a","s","d"].includes(U):this.racing&&U==="escape"?(me(ct("Race abandoned","\u5DF2\u96E2\u958B\u8CFD\u8ECA")),!0):!!(this.racing&&U==="r")},cancel(){J!=="idle"&&me()},bearing(U,ee){if(!this.racing)return null;let[fe,_e]=f(ze(U,ee,pe,8)[0]);return Math.atan2(fe,_e)},step(U,{x:ee,z:fe,pace:_e,gas:ue}){if(J==="idle"){let M=Math.abs(ee-qa[0])<1.4&&Math.abs(fe-qa[1])<1.4;M||(Me=!0);let q=M&&Me&&_e<.35&&ue<=0?Math.min(1,Q+U/$S):Math.max(0,Q-U*2);return q===Q?!1:(Q=q,p.scale.set(1,Math.max(Q,.001),1),p.position.z=1.3*(1-Q),Q>=1&&(Q=0,p.scale.set(1,.001,1),Me=!1,J="ask",se.hidden=!1,ae.focus()),!0)}if(J==="ask")return!1;if(J==="done")return(we-=U)<=0&&(re.hidden=!0,B.hidden=!0,J="idle"),!1;if(J==="count"){Ue-=U;let M=Math.ceil(Ue-.4);return re.textContent=M>0?String(M):"GO!",Ue<=.4&&(J="race",Ie=0),!0}Ue>-1&&(Ue-=U,Ue<=0&&!re.hidden&&(re.hidden=!0)),Ie+=U,B.textContent="\u23F1 "+ew(Ie);let[Ce,P]=ze(ee,fe,pe,6);if(P<9){let M=(Ce-pe+c)%c;M>0&&M<c/2&&(ve+=M,pe=Ce)}return ve>=c+h?We():P>28&&me(ct("Too far off the course","\u96E2\u958B\u8CFD\u9053\u592A\u9060")),!0}}}var tw="varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",nw=`uniform float uProgress,uRing,uWave,uFade,uSweep;varying vec2 vP;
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
}`;function Hg(){let r={uProgress:{value:0},uRing:{value:2.6},uWave:{value:-1},uFade:{value:1},uSweep:{value:0}},e=new rt(new Mn(160,160).rotateX(-Math.PI/2),new fn({uniforms:r,vertexShader:tw,fragmentShader:nw,transparent:!0,blending:pr,depthWrite:!1,toneMapped:!1}));return e.position.y=.01,e.renderOrder=-1,{mesh:e,uniforms:r,ripple(){r.uWave.value<0&&(r.uWave.value=0)},step(t){r.uWave.value>=0&&(r.uWave.value+=t*10,r.uWave.value>9&&(r.uWave.value=-1))}}}function Wg({height:r=15,gravity:e=34,delay:t=.35,still:n=!1,onLand:i}={}){let s=0,o=n?"rest":"wait",a=0,c=n?0:r,l=0,h=0;return{get drop(){return c},get resting(){return o==="rest"},step(d){s+=d,o==="wait"&&s>t&&(o="fall"),o==="fall"&&(a-=e*d,c+=a*d,c<=0&&(c=0,h+=a*.045,i?.(),a<-4?a*=-.27:(a=0,o="rest"))),h+=(-l*260-h*13)*d,l=Math.max(-.22,l+h*d)},land(){c=0,a=0,o="rest"},pose(d,u,f,g){d.position.set(u,f+c,g),d.rotation.set(0,c/r*2.6,0),d.scale.set(1-l*.45,1+l,1-l*.45)}}}var Ch=(r,e)=>Math.max(r<650?9.4:14.9,(r<650?12.4:21.5)*e/r),Ro={uReveal:{value:0},uRevealAt:{value:new lt}},Yg=5e4;function jg(r,e){let t=new Set;e.traverse(o=>t.add(o));let n=o=>o.material?[o.material].flat():[],i=new Set;r.traverse(o=>{t.has(o)||n(o).forEach(a=>i.add(a))}),e.traverse(o=>{n(o).some(a=>i.has(a))&&(o.material=Array.isArray(o.material)?o.material.map(a=>a.clone()):o.material.clone())});let s=/void\s+main\s*\(\s*\)\s*\{/;for(let o of i){if(o.isRawShaderMaterial)continue;let a=o.onBeforeCompile,c=o.customProgramCacheKey;o.onBeforeCompile=(l,h)=>{a.call(o,l,h),Object.assign(l.uniforms,Ro),l.vertexShader=l.vertexShader.replace(s,`varying vec3 vRevealW;
void main(){
 {vec4 w=vec4(position,1.);
 #ifdef USE_INSTANCING
  w=instanceMatrix*w;
 #endif
 vRevealW=(modelMatrix*w).xyz;}`);let d=l.fragmentShader.replace(s,`uniform float uReveal;uniform vec2 uRevealAt;varying vec3 vRevealW;
void main(){
 float revealD=distance(vRevealW.xz,uRevealAt);if(revealD>uReveal)discard;`),u=d.lastIndexOf("}");l.fragmentShader=d.slice(0,u)+` gl_FragColor.rgb+=vec3(1.,.5,.18)*smoothstep(.6,0.,uReveal-revealD)*step(uReveal,1e4)*.7;
`+d.slice(u)},o.customProgramCacheKey=()=>c.call(o)+"|reveal",o.needsUpdate=!0}Ro.uReveal.value=Yg}var ff=new je(921876),Eh=matchMedia("(prefers-reduced-motion: reduce)").matches,qg=Eh?.01:.7,iw=Eh?.01:1.5,Xg=r=>r<.5?4*r*r*r:1-(-2*r+2)**3/2;function Zg({renderer:r,scene:e,camera:t,sun:n,bike:i,at:s}){let[o,a,c]=s,l=new Mt;l.position.set(o,a-.03,c),e.add(l);let h=Hg(),d=h.uniforms;l.add(h.mesh);let u=new Set([i,l,n.target]),f=new Set;function g(){for(let ae of e.children)!u.has(ae)&&!ae.isLight&&ae.visible&&(ae.visible=!1,f.add(ae))}g();let v=ff.clone(),p=null,x=new V(o,a+.55,c),m=Wg({still:Eh,onLand:h.ripple}),y=.4+2.4,b=.6,T=2.3,w=!1,I=0,_=0,S=0,R=null,E=null,N=null,F=[0,0],O={active:!0,hold:g,progress(ae){_=Math.max(_,Math.min(ae,1))},reveal:X};function L(){let ae=r.domElement,te=ae.clientWidth,Le=ae.clientHeight;if(te===F[0]&&Le===F[1])return;F=[te,Le],r.setPixelRatio(Math.min(devicePixelRatio,1.65)),r.setSize(te,Le,!1);let Y=Ch(te,Le);t.top=Y/2,t.bottom=-Y/2,t.left=-Y*te/(2*Le),t.right=-t.left}function D(ae){if(I+=ae,m.step(ae),h.step(ae),m.pose(i,o,a,c),S+=(_-S)*Math.min(1,ae*6),d.uProgress.value=S,!w)y+=ae*(Eh?0:.09);else{let te=I-E.t,Le=Xg(Math.min(te/qg,1)),Y=ut.clamp((te-qg*.75)/iw,0,1),re=Xg(Y);y=E.bearing+(R.bearing-E.bearing)*Le,b=E.elev+(R.elev-E.elev)*Le;let B=2.6+250*Y*Y;Ro.uReveal.value=B,d.uRing.value=B,d.uFade.value=1-ut.smoothstep(Y,.55,1),T=E.zoom+(1-E.zoom)*re,x.lerpVectors(E.focus,R.focus,Le),v.lerpColors(ff,p??ff,ut.smoothstep(Y,.05,.7)),Y>=1&&k()}}function k(){Ro.uReveal.value=Yg,l.removeFromParent(),t.zoom=1,t.updateProjectionMatrix(),i.scale.set(1,1,1),i.position.y=a,p&&(e.background=p),O.active=!1,N()}function X(ae){return new Promise(te=>{N=te,R=ae;let Le=Math.atan2(Math.sin(ae.bearing-y),Math.cos(ae.bearing-y));y=ae.bearing-Le,E={t:I,bearing:y,elev:b,zoom:T,focus:x.clone()},Ro.uRevealAt.value.set(o,c),Ro.uReveal.value=2.6;for(let Y of f)Y.visible=!0;f.clear(),d.uSweep.value=1,w=!0,m.land()})}let $=0;function se(ae){if(!O.active)return;let te=$?Math.min((ae-$)/1e3,.05):0;if($=ae,L(),D(te),!O.active)return;e.background!==v&&(p=e.background,e.background=v);let Le=50,Y=Math.cos(b)*Le;t.position.set(x.x+Math.sin(y)*Y,x.y+Math.sin(b)*Le,x.z+Math.cos(y)*Y),t.lookAt(x),t.zoom=T,t.updateProjectionMatrix(),t.updateMatrixWorld(),n.target.position.copy(x),n.position.copy(x).add(new V(-4,10,8.5)),r.render(e,t),requestAnimationFrame(se)}return requestAnimationFrame(se),O}var St=r=>document.getElementById(r),jt=new ta,Zt=St("world"),[sw,rw]=Wt.australiaOffset,ow=Wt.split,[aw,lw]=Wt.islands,Xa=(r,e=0)=>r>=ow?[r+sw,e+rw]:[r,e],Io=r=>r<68?0:1,Ya=(r,e)=>Math.abs(r-e)<.01,cw=(r,e)=>Ya(r[0],e[0])&&(Ya(r[0],57.2)||Ya(r[0],48.6))||r[0]>57.3&&e[0]>57.3&&r[1]>108&&r[1]<122&&e[1]>108&&e[1]<122||Ya(r[0],76.95)&&Ya(e[0],76.95),Pn=vg(),Kg=()=>{},pf=Cg({sound:Pn,onStart:()=>Kg()});async function hw(){let r=new Jc({canvas:Zt,antialias:!0,alpha:!1,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=fr,r.toneMapping=ba,r.toneMappingExposure=1.16;let e=new ii(-12,12,7,-7,.1,220),t=new ga(16769976,9732998,1.8),n=new dr(16768424,3);jt.add(t,n,n.target),n.castShadow=!0,Object.assign(n.shadow.camera,{left:-15,right:15,top:14,bottom:-14,near:.1,far:60}),n.shadow.mapSize.set(2048,2048),n.shadow.normalBias=.025,n.shadow.bias=-15e-5;let i=new rt(new Mn(420,420),new kt({color:5216160,roughness:.22,metalness:.05}));i.rotation.x=-Math.PI/2,i.position.y=-.2,i.receiveShadow=!0,jt.add(i),rf(i.material,{water:[0,0,.16]});let s=new th,o=(z,W)=>s.loadAsync(`./assets/${z}.glb`,W),a=Lg(Wt),[{scene:c},{scene:l}]=await Promise.all([o("bike"),o("rider-henry")]),h=c.getObjectByName("Wolf125");h.add(...l.children),jt.add(h);let d=Zg({renderer:r,scene:jt,camera:e,sun:n,bike:h,at:[Wt.start[0],a.height(...Wt.start)+.03,Wt.start[1]]}),u=["two-shores","dexing-east-road","islands"],f=new Map,g=z=>W=>{f.set(z,[W.loaded,W.total||W.loaded*1.2]);let ye=0,Ye=0;for(let[Je,st]of f.values())ye+=Je,Ye+=st;let Ve=f.size<u.length?ye/Ye*f.size/u.length:ye/Ye;d.progress(Ve),pf.progress(Ve)},[{scene:v},{scene:p},{scene:x}]=await Promise.all(u.map(z=>o(z,g(z)))),m=new Map;for(let z of[v,p,x])z.traverse(W=>{if(!W.isMesh)return;let ye=W.material.name;m.has(ye)?W.material=m.get(ye):m.set(ye,W.material),ye==="Dexing road paint"&&Object.assign(W.material,{transparent:!1,alphaTest:.5})});let y={"Palm leaf":[.13,1.5,4],"Banana leaf":[.1,.8,2],"Banyan leaf":[.1,1.4,3],"Gum leaf":[.1,1.5,3],"Jacaranda bloom":[.1,1.5,3],"Golden rain leaf":[.1,1.4,3],"Golden rain bloom":[.1,1.4,3],"Golden rain capsule":[.1,1.4,3],"Rice shoots":[.04,0,.25]},b={"Brisbane River glaze":[0,.45,.14],"Paddy water":[0,0,.05],"Lagoon water":[0,0,.1]};for(let[z,W]of m)rf(W,{wind:y[z]??null,water:b[z]??null});let T=[];v.traverse(z=>{/^Hand-lettered.?trade.?sign.?0*02$|^Gable.?lettering/i.test(z.name)&&T.push(z)}),T.forEach(z=>z.removeFromParent()),v.getObjectByName("Wolf125")?.removeFromParent();let w=h.children.find(z=>z.name.startsWith("Rider")),I=x.getObjectByName("Islands"),_=I.userData,S=[I.getObjectByName("Taiwan"),I.getObjectByName("Australia")],R=I.getObjectByName("Airliner"),E=R.getObjectByName("Airliner_stairs"),N=I.getObjectByName("Clouds"),F=I.getObjectByName("Boats"),O=[...I.getObjectByName("Name_letters")?.children??[]];v.add(...p.children);{let z=new dn,W=new V;for(let ye of[...v.children]){if(ye===h||ye.getObjectById(h.id)||(z.setFromObject(ye),z.isEmpty()))continue;z.getCenter(W);let[Ye,Ve]=Xa(W.x,W.z);ye.position.x+=Ye-W.x,ye.position.z+=Ve-W.z,S[Io(Ve)].attach(ye)}}v.add(...S);let L=new Set;function D(z,W){z.updateWorldMatrix(!0,!0);let ye=z.matrixWorld.clone().invert(),Ye=new Map,Ve=[];z.traverse(Je=>{if(!Je.isMesh)return;for(let _t=Je.parent;_t;_t=_t.parent)if(_t===W||W?.includes?.(_t))return;let st=Je.geometry.index?Je.geometry.toNonIndexed():Je.geometry.clone();st.applyMatrix4(new et().multiplyMatrices(ye,Je.matrixWorld));for(let _t of Object.keys(st.attributes))["position","normal","uv"].includes(_t)||st.deleteAttribute(_t);st.attributes.uv||st.setAttribute("uv",new Ct(new Float32Array(st.attributes.position.count*2),2));let wt=Je.material;Ye.has(wt)||Ye.set(wt,[]),Ye.get(wt).push(st),Ve.push(Je),wt.name.startsWith("Lamp")&&L.add(wt)}),Ve.forEach(Je=>Je.removeFromParent());for(let[Je,st]of Ye){let wt=new rt(So(st),Je);wt.castShadow=wt.receiveShadow=!0,z.add(wt),st.forEach(_t=>_t.dispose())}}let k=xg(jt,v,Xa,O);for(let z of S)D(z,null);let X=[-.74,.78].map(z=>{let W=new Mt;W.position.set(z,.355,0),h.add(W);let ye=h.children.filter(Ye=>Ye.isMesh&&/^(Road.tyre|Polished.rim|Drum.hub|Cross-laced.spoke)/i.test(Ye.name)&&Ye.position.x>0==z>0);for(let Ye of ye)W.attach(Ye);return h.remove(W),W}),$=new V(-.17,.38,0).normalize(),se=new Mt;se.position.set(.5,1,0),h.add(se),h.updateWorldMatrix(!0,!0);{let z=new dn,W=new V;for(let ye of[...h.children]){if(!ye.isMesh)continue;(/^(Fork|Gaiter|Grip|Handlebar|Headlight|Fluted|Round.headlamp|Gauge|Speedometer|Chrome.mirror|Mirror.stalk)/i.test(ye.name)||/^(Amber.indicator|Indicator.stalk|Rolled.chrome.mudguard)/i.test(ye.name)&&h.worldToLocal(z.setFromObject(ye).getCenter(W)).x>.3)&&se.attach(ye)}}D(h,[w,se]),D(se,null);for(let z of X)h.add(z),D(z,null);se.attach(X[1]),D(R,E),D(E,null),D(N,null),N.traverse(z=>{z.isMesh&&(z.castShadow=!1)}),jt.add(v,R,N),N.visible=!1,R.rotation.order="YZX",h.rotation.order="YXZ";let ae=F?F.children.map((z,W)=>(z.traverse(ye=>{ye.isMesh&&(ye.castShadow=ye.receiveShadow=!0)}),{b:z,i:W,y:z.position.y})):[];F&&jt.add(F);let te=JSON.parse(_.colliders),Le=z=>(m.get(z)?.color??new je(.4,.5,.25)).clone().multiplyScalar(1.15),Y=_g(Wt,te,[Le("Island grass \u2022 Taiwan"),Le("Island grass \u2022 Australia")]);jt.add(Y);let re=bg(Wt,cw);jt.add(re);let B=new Mt;if(_.lighthouse){let[z,W,ye]=JSON.parse(_.lighthouse);B.position.set(z,W,ye);let Ye=new us(2.4,18,20,1,!0).translate(0,-9,0).rotateZ(Math.PI/2),Ve=new an({color:16770736,transparent:!0,opacity:0,blending:pr,depthWrite:!1,side:nn});for(let Je of[0,Math.PI]){let st=new rt(Ye,Ve);st.rotation.y=Je,st.rotation.z=-.06,B.add(st)}B.userData.glow=Ve,B.visible=!1,jt.add(B)}let J=Tg(jt,Wt.pads,{boards:Ag,base:new URL("./assets/",location.href),still:matchMedia("(prefers-reduced-motion: reduce)").matches,tr:ct,lang:()=>wr,bike:()=>h.position,world:Wt,projects:Oh}),Q=24,Me=new Ui(new ua(.07,1),new kt({color:16183784,roughness:1,transparent:!0,opacity:.45,depthWrite:!1}),Q);Me.frustumCulled=!1,jt.add(Me);let Ie=new Float32Array(Q).fill(1),Ue=Array.from({length:Q},()=>new V),pe=new V(-1,.36,.2),ve=new et,we=new bn,ze=new V,Ee=0,oe=0;function me(z,W){if(oe-=z,W&&oe<=0){oe=W;let Ye=Ee++%Q;Ie[Ye]=0,h.localToWorld(Ue[Ye].copy(pe))}let ye=!1;for(let Ye=0;Ye<Q;Ye++){let Ve=Ie[Ye]=Math.min(1,Ie[Ye]+z*1.7);Ve<1&&(ye=!0,Ue[Ye].y+=z*.4),ze.setScalar(Ve<1?Math.sin(Math.PI*Ve)*(.6+Ve*1.6):0),Me.setMatrixAt(Ye,ve.compose(Ue[Ye],we,ze))}return Me.instanceMatrix.needsUpdate=!0,ye}me(0,0);let We=[-39.5,-29.5,-14.2,-5.4,-.25,5.05,-2.9,22,31].map(z=>{let[W,ye]=Xa(z,z===-2.9?.85:z<-20?-1.4:-.42);return{at:new V(W,2.14,ye),kind:"shop"}});for(let[z,W,ye,Ye]of JSON.parse(_.lamps))We.push({at:new V(z,W,ye),kind:Ye});let U={shop:16751432,tungsten:16753754,led:14871807},ee=Array.from({length:4},()=>{let z=new ur(16751432,0,6,2);return jt.add(z),{light:z,source:null}}),fe=Array.from({length:6},()=>{let z=new hr(16753754,0,10,1.05,.75,1.6);return jt.add(z,z.target),{light:z,source:null}}),_e=["Streetlamp glow","Streetlamp LED"].map(z=>m.get(z)).filter(Boolean),ue=m.get("Brisbane River glaze"),Ce=0,P=!1,M=1,q=0,le=new V(1e9,0,0);function ge(z){le.copy(z);let W=Ve=>Ve.sort((Je,st)=>Je.at.distanceToSquared(z)-st.at.distanceToSquared(z)),ye=W(We.filter(Ve=>Ve.kind==="shop")),Ye=W(We.filter(Ve=>Ve.kind!=="shop"));ee.forEach((Ve,Je)=>{Ve.source=ye[Je],Ve.light.position.copy(Ve.source.at)}),fe.forEach((Ve,Je)=>{Ve.source=Ye[Je],Ve.light.color.setHex(U[Ve.source.kind]),Ve.light.position.copy(Ve.source.at),Ve.light.target.position.set(Ve.source.at.x,0,Ve.source.at.z),Ve.light.target.updateMatrixWorld()}),be()}function be(){_e.forEach(z=>z.emissiveIntensity=Ce*4);for(let z of ee)z.light.intensity=q;for(let z of fe)z.light.intensity=Ce*140;J.night(Ce),B.visible=Ce>.02,B.userData.glow&&(B.userData.glow.opacity=Ce*.16)}function Te(z){if(M>=1)return!1;M=Math.min(1,M+z/(P?.9:.35));let W=M;return Ce=P?W<.18?W*2:W<.3?.08:W<.45?.7:W<.55?.25:Math.min(1,.4+W*.6):1-W,be(),!0}let ie=["#373e54","#a4b9ee","#a5c2e9","#615b73",1.1,1.22,3.7,"#132538",1],ce=["#b6a3a9","#ffb98f","#e8cfe0","#85808f",2.4,1.45,1.4,"#41778f",.55],Pe=["#c0c0b2","#fff0d6","#e9ece2","#958f86",3.4,1.22,.3,"#4f9aa6",0],de=[[0,ie],[315,ie],[375,ce],[450,Pe],[960,Pe],[1050,["#c3b4a0","#ffdaac","#fbe8ce","#a2958d",3.6,1.64,.45,"#4f97a0",.08]],[1110,["#9d929b","#ff9c62","#e6c8e4","#787586",2.7,1.55,1.6,"#3c6f86",.55]],[1170,ie],[1440,ie]],Qe=()=>{let[z,W]=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Taipei",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date).split(":").map(Number);return z*60+W},it=document.querySelector(".caption"),ft=new V,G=new V(7,13,9),xe=Qe(),ne=!0,Ne=1,Se=0,he=Math.atan2(16,19),qe=!1,Ge=!0,Tt=1,dt=.4,Tn=Math.atan2(16,19),Dt=new V(0,1.2,-.16),xn=.12,tt=0,vn=null,Ji=0,Ln=0,Cr=0,Qi=0,es=0,bi=0,_s=0,Mi=0,Rr=0,Po=-1e9,bs=0,Xs=0,ja=0,Si={drive:1,lean:0,rpm:.08,brake:0},oi=0,Ir=0,Ys=0,C={w:1,h:1},H=null,K=0,Z=!1,j=matchMedia("(prefers-reduced-motion: reduce)").matches,Re=!j&&localStorage.getItem("ride-motion")!=="off",Be=localStorage.getItem("ride-quality")??"high",Fe=z=>String(Math.floor(z/60)%24).padStart(2,"0")+"\u2236"+String(z%60).padStart(2,"0");function He(){let z=xe,W=de.findIndex(([An])=>An>z)-1,[ye,Ye]=de[Math.max(0,W)],[Ve,Je]=de[Math.max(1,W+1)],st=ut.clamp((z-ye)/Math.max(Ve-ye,1),0,1),wt=An=>new je(Ye[An]).lerp(new je(Je[An]),st),_t=An=>ut.lerp(Ye[An],Je[An],st),Ht=_t(8);it.style.color=Ht>.5?"#fff1dc":"#242b27",it.style.textShadow="none",jt.background=wt(0),i.material.color.copy(wt(7)),ue?.color.copy(wt(7)),n.color.copy(wt(1)),t.color.copy(wt(2)),t.groundColor.copy(wt(3));let Et=(z-360)/720*Math.PI;ft.set(-Math.cos(Et)*12-4,4+Math.max(0,Math.sin(Et))*6.5,8.5).lerp(G,ut.smoothstep(Ht,.4,.9)),n.intensity=_t(4),t.intensity=_t(5),L.forEach(An=>An.emissiveIntensity=_t(6)),q=1+13*Ht*Ht,re.material.uniforms.uColor.value.setScalar(1-.72*Ht);let rn=z>=1080||z<360;rn!==P&&(P=rn,M=j?.999:0),be(),St("time").value=z,St("clock").textContent=Fe(z),St("live").setAttribute("aria-pressed",String(ne)),St("live").textContent=ne?"\u25CF Live":"Live",St("livedot").classList.toggle("on",ne),Ge=!0}setInterval(()=>{ne&&Qe()!==xe&&(xe=Qe(),He())},15e3),St("time").oninput=z=>{ne=!1,xe=+z.target.value,He()},St("live").onclick=()=>{ne=!0,xe=Qe(),He()};let Ke=St("dial"),at=St("clockbtn"),pt=z=>{Ke.hidden=!z,at.setAttribute("aria-expanded",String(z))};at.onclick=()=>pt(Ke.hidden),document.addEventListener("pointerdown",z=>{!Ke.hidden&&!z.target.closest(".clockwrap")&&pt(!1)}),St("time").addEventListener("change",()=>Zt.focus());for(let z of document.querySelectorAll("[data-setlang]"))z.onclick=()=>{lf(z.dataset.setlang),Zt.focus()};Wa(()=>{for(let z of document.querySelectorAll("[data-setlang]"))z.setAttribute("aria-pressed",String(z.dataset.setlang===wr))});function Xe(){let{w:z,h:W}=C,ye=Ch(z,W)/Tt*(1+Ir+Ys)*Ne;e.top=ye/2,e.bottom=-ye/2,e.left=-ye*z/(2*W),e.right=-e.left,e.updateProjectionMatrix(),Ge=!0}function At(){let{width:z,height:W}=Zt.getBoundingClientRect();r.setPixelRatio(Math.min(devicePixelRatio,Be==="high"?1.65:1)),r.setSize(z,W,!1),C={w:z,h:W},Xe()}function Gt(){n.castShadow=Be==="high",Y.visible=Be==="high",At()}let Ot=()=>St("zoom").textContent=Tt<1.2?ct("Zoom in +","\u653E\u5927 +"):ct("Wide view \u2212","\u5EE3\u89D2 \u2212");St("zoom").onclick=()=>{Tt=Tt<1.2?1.5:1,Ot(),Xe(),Zt.focus()},Zt.addEventListener("wheel",z=>{z.preventDefault(),Tt=ut.clamp(Tt*Math.exp(-z.deltaY*(z.ctrlKey?.01:.0015)),.55,2.6),Ot(),Xe()},{passive:!1});let yt=null;Zt.onpointerdown=z=>{Pn.start(),yt=[z.clientX,z.clientY,dt,Tn],Zt.setPointerCapture(z.pointerId)},Zt.onpointermove=z=>{yt&&(dt=yt[2]-(z.clientX-yt[0])*.006,Tn=ut.clamp(yt[3]+(z.clientY-yt[1])*.005,.32,1.4),Ge=!0)},Zt.onlostpointercapture=()=>yt=null;let hn=new _a,Oe=null;Zt.addEventListener("pointerdown",z=>Oe=[z.clientX,z.clientY]),Zt.addEventListener("pointerup",z=>{if(!Oe||H||Math.hypot(z.clientX-Oe[0],z.clientY-Oe[1])>6)return;let W=Zt.getBoundingClientRect();hn.setFromCamera(new lt((z.clientX-W.left)/W.width*2-1,-(z.clientY-W.top)/W.height*2+1),e);let ye=J.hit(hn);ye&&Sf(ye)});let Kt=new Set,mt=new Map,Nn=z=>({arrowup:"w",arrowdown:"s",arrowleft:"a",arrowright:"d"})[z.key.toLowerCase()]??z.key.toLowerCase(),kn=JSON.parse(_.airliner),Qn=[kn.door[0],kn.door[1]-.8];function wi(z){let W=Wt.islands[z].runway;K=z,R.position.set(W.park,0,W.z),R.rotation.set(0,Math.PI,0),E.visible=!0}let Rt=(z,[W,ye])=>{let Ye=Wt.islands[z].runway;return[Ye.park-W,Ye.z-ye]},zt=z=>Rt(K,z);function Ti(){return H?[]:kn.rects.map(([z,W,ye,Ye])=>{let[Ve,Je]=zt([W,Ye]),[st,wt]=zt([z,ye]);return[Ve,st,Je,wt]})}let Lt=Fg({bike:h,root:w,batch:D,levers:m.get("Satin nickel"),ground:a,bars:se});w.removeFromParent();let Ai=new an({color:16763276,transparent:!0,opacity:.55,depthFunc:Jr,depthWrite:!1}),Ei=new rt(new $t(.075,.1,.16),new kt({color:5901576,emissive:16722450,emissiveIntensity:.15,roughness:.4}));Ei.position.set(-.905,.83,0),h.add(Ei);let Pr=160,js=new Ui(new Mn(.34,.085).rotateX(-Math.PI/2),new an({color:1841430,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Pr);js.instanceMatrix.setUsage(Gu),js.frustumCulled=!1,jt.add(js);{let z=new et().makeScale(0,0,0);for(let W=0;W<Pr;W++)js.setMatrixAt(W,z)}let $g=0,Jg=new et,mf=new bn,Lo=new V,Qg=new V(1,1,1),e0=new V(0,1,0);function t0(){h.localToWorld(Lo.set(-.74,0,0)),Lo.y=a.height(Lo.x,Lo.z)+.012,mf.setFromAxisAngle(e0,xn),js.setMatrixAt($g++%Pr,Jg.compose(Lo,mf,Qg)),js.instanceMatrix.needsUpdate=!0}let gf=[...aw.blocks,...lw.blocks,...te.rects,...J.list.map(z=>z.rect)],n0=te.circles,Ci=.45;function No(z,W){if(!a.rideable(z,W))return!1;for(let ye of gf)if(z>ye[0]-Ci&&z<ye[1]+Ci&&W>ye[2]-Ci&&W<ye[3]+Ci)return!1;for(let ye of Ti())if(z>ye[0]-Ci&&z<ye[1]+Ci&&W>ye[2]-Ci&&W<ye[3]+Ci)return!1;for(let[ye,Ye,Ve]of n0){let Je=z-ye,st=W-Ye;if(Je*Je+st*st<(Ve+Ci)*(Ve+Ci))return!1}return!0}let Za=()=>Zt.clientWidth<650;function Fo(z,W,ye=0){Kt.clear(),mt.clear(),h.position.set(z,a.height(z,W)+.03,W),xn=ye,tt=0,Qi=es=bi=_s=Mi=bs=Xs=0,Rr=a.height(z,W),Dt.x=z,Dt.z=W-(Za()?1.6:2),Ge=!0,K!==Io(W)&&wi(Io(W))}function Do(){Ii?.cancel(),H&&Dr(),Fo(...Wt.start),dt=.4,Tn=Math.atan2(16,19),k.reset()}function xf(z,W,ye=0){Ii?.cancel(),H&&Dr(),Fo(z,W,ye),Zt.focus()}let Rh=St("sound"),vf=()=>{Rh.textContent=Pn.muted?ct("Sound off","\u975C\u97F3"):ct("Sound on","\u8072\u97F3 \u958B"),Rh.setAttribute("aria-pressed",String(!Pn.muted))},Ih=()=>{Pn.toggle(),vf()};Rh.onclick=()=>{Ih(),Zt.focus()},Wa(()=>{vf(),Ot(),vn=null,J.relabel()}),k.onHit(z=>{Pn.thump(z),j||(oi=Math.min(.5,oi+z*.1)),tt*=.95}),St("reset").onclick=()=>{Do(),Zt.focus()};let yf=Oh.filter(z=>z.stop).map(z=>{let[W,ye]=Xa(z.x,0);return{x:W,z:ye,name:z.stop,title:z.title,text:z.summary,link:"index.html#"+z.id,label:ct("Project details","\u4F5C\u54C1\u4ECB\u7D39")}}),Ph=St("toast"),_f=0,bf=-1e9;function i0(){let z=performance.now();z-bf>5e3&&(bf=z,Lr(ct("\u{1F43E} Stopping for the strays","\u{1F43E} \u6709\u8C93\u72D7\uFF0C\u81EA\u52D5\u715E\u8ECA"),2e3))}function Mf(){let z=performance.now();z-Po>3500&&(Po=z,Lr(ct("\u26F0 Too steep to ride up here","\u26F0 \u592A\u9661\u4E86\uFF0C\u9A0E\u4E0D\u4E0A\u53BB"),2400))}function Lr(z,W=2600){Ph.textContent=z,Ph.classList.remove("gone"),clearTimeout(_f),_f=setTimeout(()=>Ph.classList.add("gone"),W)}function Sf(z){let W=window.open(z.url,"_blank");W?(W.opener=null,Lr(ct("\u2197 "+z.title+" opened in a new tab","\u2197 \u5DF2\u5728\u65B0\u5206\u9801\u6253\u958B "+z.title))):Lr(ct("Press Enter or tap the button to open "+z.title,"\u6309 Enter \u6216\u9EDE\u6309\u9215\u6253\u958B "+z.title),4e3)}let Lh=St("note");function wf(){if(!(!vn||H)){if(vn.gate)return Cf();if(vn.pad)return Sf(vn.pad);tt=0,Kt.clear(),mt.clear(),St("shop").textContent=vn.name,St("title").textContent=vn.title,St("story").textContent=vn.text,St("link").hidden=!vn.link,vn.link&&(St("link").href=vn.link,St("link").textContent=vn.label+" \u2197"),Lh.showModal()}}St("visit").onclick=wf,St("close").onclick=()=>Lh.close();let Nh=St("skip");Nh.onclick=()=>{H&&Dr(),Zt.focus()};let Tf=z=>{let[W,ye]=Rt(z,Qn);return[W,ye,0]},s0=[{icon:"\u2605",zh:"\u8D77\u9EDE",en:"Start \xB7 HENRY TSAI",at:[...Wt.start,0]},{icon:"\u{1F3C1}",zh:"\u74B0\u53F0\u8CFD\u8ECA",en:"Round-Taiwan race",at:[-26,6.4,Math.PI/2]},{icon:"\u2693",zh:"\u6F01\u6E2F\u71C8\u5854",en:"Harbour and lighthouse",at:[-112,-6,Math.PI]},{icon:"\u{1F3EE}",zh:"\u5EDF\u53E3\u591C\u5E02",en:"Night market",at:[-94,13.7,Math.PI]},{icon:"\u25A6",zh:"\u4F5C\u54C1\u5EE3\u5834",en:"Project plaza",at:[-64,8,Math.PI]},{icon:"\u{1F6F5}",zh:"\u5764\u9D3B\u6A5F\u8ECA",en:"Motorbike shop",at:[3.5,2.65,0]},{icon:"\u2708",zh:"\u53F0\u7063\u6A5F\u5834",en:"Taiwan airport",at:Tf(0)},{icon:"\u2708",zh:"\u5E03\u91CC\u65AF\u672C\u6A5F\u5834",en:"Brisbane airport",at:Tf(1)},{icon:"\u{1F309}",zh:"\u5E03\u91CC\u65AF\u672C\u6CB3",en:"Brisbane River",at:[...Xa(22,2.65),0]},{icon:"\u25A6",zh:"\u5E03\u91CC\u65AF\u672C\u4F5C\u54C1",en:"Brisbane projects",at:[121.5,124.5,0]},{icon:"\u{1F3A1}",zh:"\u6469\u5929\u8F2A",en:"Big wheel",at:[98,117.5,0]},{icon:"\u{1F334}",zh:"\u6F5F\u6E56",en:"Lagoon",at:[126,137.5,0]},{icon:"\u{1F3D6}",zh:"\u6D77\u7058",en:"Beach",at:[104,190,0]}],Ri=Rg({world:Wt,pads:Wt.pads,stops:yf,markers:s0,travel:xf,player:()=>H?{x:R.position.x,z:R.position.z,heading:H.yaw}:{x:h.position.x,z:h.position.z,heading:xn},options:{sound:{label:()=>Pn.muted?ct("Off","\u95DC"):ct("On","\u958B"),run:Ih},quality:{label:()=>Be==="high"?ct("High","\u9AD8"):ct("Low","\u4F4E"),run:()=>{Be=Be==="high"?"low":"high",localStorage.setItem("ride-quality",Be),Gt()}},live:{label:()=>ne?ct("Taipei time \u25CF Live","\u53F0\u5317\u6642\u9593 \u25CF Live"):ct("Manual \xB7 back to Live","\u624B\u52D5 \xB7 \u56DE\u5230 Live"),run:()=>{ne=!0,xe=Qe(),He()}},motion:{label:()=>Re?ct("Wind and water on","\u98A8\u548C\u6C34 \u958B"):ct("Still","\u975C\u6B62"),run:()=>{Re=!Re,localStorage.setItem("ride-motion",Re?"on":"off"),Ge=!0}},respawn:{run:()=>xf(...Wt.start)},reset:{run:Do}}});St("guidebtn").onclick=()=>Ri.toggle("home"),St("mapbtn").onclick=()=>Ri.toggle("map");let r0=St("drivehint");window.onkeydown=z=>{if(!Z||Lh.open||z.ctrlKey||z.metaKey||z.altKey)return;let W=Nn(z);if(z.key.startsWith("Arrow")&&!Ri.isOpen&&(z.preventDefault(),z.target!==Zt&&Zt.focus()),Ri.isOpen){W==="escape"?(z.preventDefault(),Ri.close()):W==="m"?Ri.toggle("map"):(W==="h"||W==="?")&&Ri.toggle("home");return}if(W==="m"){Ri.open("map"),Ka();return}if(W==="h"||W==="?"){Ri.open("home"),Ka();return}if(W==="l"){Ih();return}if(H){(W==="escape"||W==="e")&&Dr();return}if(Ii.key(W)){z.preventDefault();return}["w","a","s","d","shift"].includes(W)&&(W!=="shift"&&z.preventDefault(),Kt.add(W),Pn.start(),r0.classList.add("gone")),(W==="e"||z.key==="Enter"&&!z.target.closest?.("button,a,input,select,textarea"))&&!z.repeat&&wf(),W==="r"&&Do()},window.onkeyup=z=>Kt.delete(Nn(z));for(let z of document.querySelectorAll("[data-drive]"))z.onpointerdown=W=>{W.preventDefault(),Pn.start(),z.setPointerCapture(W.pointerId),mt.set(W.pointerId,z.dataset.drive)},z.onlostpointercapture=W=>mt.delete(W.pointerId);function Ka(){Kt.clear(),mt.clear(),tt=0,Ji=0}window.addEventListener("blur",Ka);let Nr=1,Zs=2.6,Fr=8,$a=2.6,Af=1.4,Ef=9;function o0(z){let W=Ve=>{let Je=1-Ve;return[0,1].map(st=>Je*Je*Je*z[0][st]+3*Je*Je*Ve*z[1][st]+3*Je*Ve*Ve*z[2][st]+Ve*Ve*Ve*z[3][st])},ye=[[0,...W(0)]],Ye=0;for(let Ve=1;Ve<=240;Ve++){let Je=W(Ve/240),st=ye[Ve-1];Ye+=Math.hypot(Je[0]-st[1],Je[1]-st[2]),ye.push([Ye,...Je])}return{length:Ye,at:Ve=>{Ve=ut.clamp(Ve,0,Ye);let Je=0,st=240;for(;st-Je>1;){let Et=Je+st>>1;ye[Et][0]<Ve?Je=Et:st=Et}let wt=ye[Je],_t=ye[st],Ht=(Ve-wt[0])/Math.max(_t[0]-wt[0],1e-6);return[wt[1]+(_t[1]-wt[1])*Ht,wt[2]+(_t[2]-wt[2])*Ht]}}}function Cf(){Ii.cancel();let z=Wt.islands[K].runway,W=Wt.islands[1-K].runway,ye=o0([[z.liftoff,z.z],[z.liftoff-30,z.z],[W.touchdown-30,W.z],[W.touchdown,W.z]]);H={t:0,from:z,to:W,path:ye,v0:2*(z.park-z.liftoff)/Zs,v1:2*(W.park-W.touchdown)/$a,yaw:Math.PI,bank:0},vn=null,St("visit").hidden=!0,Nh.hidden=!1,h.visible=!1,tt=0,Kt.clear(),mt.clear(),Pn.update(0,0),j&&Dr()}function Dr(){let z=H?Io(H.to.z):K;H=null,Ys=0,Xe(),N.visible=!1,h.visible=!0,Nh.hidden=!0,wi(z);let[W,ye]=zt(Qn);Fo(W,ye,0)}function a0(z){let W=H;W.t+=z;let ye=W.t,Ye,Ve=0,Je,st=Math.PI,wt=0,_t=0,{from:Ht,to:Et,path:rn}=W;if(E.visible=ye<Nr*.5,(ye-=Nr)<0)Ye=Ht.park,Je=Ht.z;else if((ye-=Zs)<0){let En=1+ye/Zs;Ye=Ht.park+(Ht.liftoff-Ht.park)*En*En,Je=Ht.z}else if((ye-=Fr)<0){let En=1+ye/Fr,Ks=En*En,Xn=Ks*En,Bo=rn.length,$s=(Xn-2*Ks+En)*Fr*W.v0+(-2*Xn+3*Ks)*Bo+(Xn-Ks)*Fr*W.v1;[Ye,Je]=rn.at($s);let[Uo,el]=rn.at($s+1.5),Oo=$s/Bo;Ve=Ef*ut.smoothstep(Oo,0,.24)*(1-ut.smoothstep(Oo,.76,1));let tl=($s+1.5)/Bo,zo=Ef*ut.smoothstep(tl,0,.24)*(1-ut.smoothstep(tl,.76,1));st=Math.atan2(-(el-Je),Uo-Ye),wt=Math.atan2(zo-Ve,1.5);let Ss=st-W.yaw;Ss=Math.atan2(Math.sin(Ss),Math.cos(Ss)),_t=ut.clamp(-Ss/Math.max(z,.001)*.35,-.55,.55)}else if((ye-=$a)<0){let En=1+ye/$a;Ye=Et.touchdown+(Et.park-Et.touchdown)*(1-(1-En)*(1-En)),Je=Et.z,st=0}else if((ye-=Af)<0)Ye=Et.park,Je=Et.z,st=Math.PI*ut.smoothstep(1+ye/Af,0,1);else return Dr();W.yaw=st,W.bank=ut.damp(W.bank,_t,3,z),R.position.set(Ye,Ve,Je),R.rotation.set(W.bank,st,wt);let An=W.t>Nr+Zs*.6&&W.t<Nr+Zs+Fr+$a*.3;N.visible=An;let Ms=W.t>Nr+Zs&&W.t<Nr+Zs+Fr?1.3:.35;return Math.abs(Ys-Ms)>.002&&(Ys=ut.damp(Ys,Ms,1.6,z),Xe()),!0}function Ja(z){if(Ln=0,document.hidden)return;if(d.active){Ji=z,Ln=requestAnimationFrame(Ja);return}let W=Ji?Math.min((z-Ji)/1e3,.1):0;Ji=z,Te(W)&&(Ge=!0);let ye=Re&&Z;if(ye){Co.uTime.value+=W;for(let{b:_t,i:Ht,y:Et}of ae){let rn=Co.uTime.value;_t.position.y=Et+Math.sin(rn*1.3+Ht*2)*.06,_t.rotation.x=Math.sin(rn*1.1+Ht)*.05,_t.rotation.y=Math.sin(rn*.4+Ht)*.04}B.visible&&(B.rotation.y+=W*.7)}let Ye;if(H&&a0(W))Ge=!0,Pn.update(0,0),Ye=new V(R.position.x,R.position.y+2.4,R.position.z-2);else{let _t=ai=>Kt.has(ai)||[...mt.values()].includes(ai),Ht=+_t("a")-+_t("d"),Et=+_t("w")-+_t("s"),rn=Kt.has("shift")?1:0,An=7+2.6*rn,Ms=Qa.ahead(h.position.x,h.position.z,xn,tt||Et*.01);Ms!==null&&Math.abs(tt)>.4&&Ms<.5+tt*tt/16+Math.abs(tt)*.2&&(Et=tt>0?-1:1,i0()),Ii.frozen&&(Et=0);let En;Et>0?En=tt<0?10:tt>An?-2.5:((6.2+2.5*rn)*(1-tt/An)+.4)*Si.drive:Et<0?En=tt>.05?-11:-2.2*Math.max(0,1+tt/1.3):En=-Math.sign(tt)*Math.min(Math.abs(tt)/Math.max(W,.001),1.5+.1*tt*tt),En-=6.9*Math.sin(Se);let Ks=tt;tt=ut.clamp(tt+En*W,-1.3,9.6),Ms!==null&&tt>0&&(tt=Math.min(tt,Ms<.15?0:Ms<1.2?.45:tt)),Ii.frozen&&(tt=0),Qi=ut.damp(Qi,Ht,10,W);let Xn=Math.abs(tt),Bo=ut.clamp(Xn/1.8,0,1)*(1-.4*ut.clamp((Xn-4)/5,0,1)),$s=Qi*2.1*Bo*(tt<0?-1:1),Uo=Xn>.012;if(se.quaternion.setFromAxisAngle($,Qi*ut.lerp(.55,.08,ut.clamp(Xn/5,0,1))),Et>0&&Se>.3&&tt<.8&&tt<=Ks&&Mf(),Uo){for(let d0 of X)d0.rotation.z-=tt*W/.355;xn+=$s*W;let{x:ai,z:zf}=h.position,ko=ai+Math.cos(xn)*tt*W,Vo=zf-Math.sin(xn)*tt*W;No(ko,Vo)?h.position.set(ko,h.position.y,Vo):(a.tooSteep(ko,Vo)&&Mf(),No(ko,zf)?(h.position.x=ko,tt*=1-2*W):No(ai,Vo)?(h.position.z=Vo,tt*=1-2*W):(Math.abs(tt)>2.5&&(Pn.thump(Math.abs(tt)*.5),j||(oi=Math.min(.4,oi+.15))),tt*=-.2))}let el=ut.clamp(-Math.atan(tt*$s/9.8)*1.7,-.5,.5)+Si.lean,Oo=W?ut.clamp((tt-Ks)/W*.012,-.1,.09):0;W&&(bi+=((el-es)*60-bi*12)*W,es+=bi*W,Xs+=((Oo-bs)*95-Xs*10)*W,bs+=Xs*W);let tl=Math.abs(es-el)>5e-4||Math.abs(bs-Oo)>5e-4||Math.abs(Xs)>.002||Math.abs(bi)>.002||Math.abs(Mi)>.002,{x:zo,z:Ss}=h.position,Rf=Math.cos(xn)*.6,If=Math.sin(xn)*.6,Dh=a.height(zo,Ss);Se=Math.atan2(a.height(zo+Rf,Ss-If)-a.height(zo-Rf,Ss+If),1.2);let Pf=W?(Dh-Rr)/W:0;Rr=Dh,W&&(Mi+=(-_s*220-Mi*14-Pf*12)*W+(Math.random()-.5)*Xn*.012*W*60,_s=ut.clamp(_s+Mi*W,-.04,.04));let l0=Xn<.3&&!j?Math.sin(Ji*.37)*.0016:0;h.rotation.set(es,xn,bs+Se),h.position.y=Dh+.03+Math.abs(bs)*.76+_s+l0,h.updateMatrixWorld(!0),Si=Lt.update(W,{speed:tt,gas:Et,steer:Qi,lean:es,rise:Pf}),Z&&Qa.step(W,h.position,tt,xn,Et,performance.now()/1e3)&&(Ge=!0),Si.busy&&(Ge=!0),Si.clunk&&Pn.clunk(),Ei.material.emissiveIntensity=.15+Si.brake*3.2;let Lf=Si.brake>.5&&tt>3;Pn.skid(Lf?Math.min(1,(tt-3)/5):0),Lf&&(ja-=tt*W)<=0&&(ja=.16,t0()),(Uo||tl)&&(Ge=!0),k.step(W,h,tt,xn)&&(Ge=!0),me(W,Et>0?.05:Uo?.18:0)&&(Ge=!0),Pn.update(tt,Et>0?1:0,Si.rpm);let{x:ts,z:ei}=h.position,Br=J.at(ts,ei);J.step(W,Br,Xn<.35&&Et<=0,ts,ei)&&(Ge=!0),Ii.step(W,{x:ts,z:ei,pace:Xn,gas:Et})&&(Ge=!0);let Yn=Br?{pad:Br,name:"\u2197 "+Br.title}:yf.find(ai=>Math.abs(ts-ai.x)<2.25&&ei-ai.z<3.25&&ei-ai.z>-1),[c0,h0]=zt(Qn);!Yn&&Math.hypot(ts-c0,ei-h0)<2.4&&(Yn={gate:!0,name:"\u2708 "+ct(["Fly to Taiwan","Fly to Brisbane"][1-K]+" (E)","\u98DB\u5F80"+Wt.islands[1-K].name+"\uFF08E\uFF09")}),Yn?.name!==vn?.name&&(vn=Yn,St("visit").hidden=!Yn,Yn&&(St("visit").textContent=Yn.gate?Yn.name:Yn.pad?ct("\u2197 Open "+Yn.pad.title+" on GitHub (Enter)","\u2197 \u5728 GitHub \u6253\u958B "+Yn.pad.title+"\uFF08Enter\uFF09"):ct("Explore "+Yn.name+"  \u2197","\u901B\u901B "+Yn.name+"  \u2197")));let Nf=Wt.islands[Io(ei)],Ff=Nf.land.map(ai=>ai[0]),Df=Math.min(...Ff),u0=Math.max(...Ff);St("district").textContent=ct(["Taiwan","Brisbane"][Io(ei)],Nf.name),St("district").lang=wr==="zh"?"zh-Hant":"en",St("meter").style.setProperty("--progress",ut.clamp((ts-Df)/(u0-Df)*100,0,100)+"%");let Bf=Za();Ye=new V(ts+Math.cos(xn)*tt*.32,(Bf?.9:1.2)+a.height(ts,ei),ei-(Bf?1.6:2)-Math.sin(xn)*tt*.15);let Uf=j?0:Math.min(Xn/9,1)*.12;Math.abs(Ir-Uf)>5e-4&&(Ir=ut.damp(Ir,Uf,2,W),Xe());let nl=Br?.live?Br:null;nl&&Ye.set(nl.x,2.1+a.height(ts,ei),(ei+nl.z-3.3)/2-.3);let{w:Bh,h:Uh}=C,Of=nl?Math.min(1,Math.max(6.6,4.4/(Bh<Uh?.8:.62)*Uh/Bh)/(Ch(Bh,Uh)/Tt)):1;Math.abs(Ne-Of)>5e-4&&(Ne=ut.damp(Ne,Of,2.2,W),Xe())}Dt.distanceToSquared(Ye)>1e-5&&(Dt.lerp(Ye,1-Math.exp(-(H?3:4)*W)),Ge=!0);let Ve=H?null:Ii.bearing(h.position.x,h.position.z);if(Ve!==null&&!yt){let _t=Math.atan2(Math.sin(Ve-dt),Math.cos(Ve-dt));Math.abs(_t)>.001&&(dt+=_t*(1-Math.exp(-2.2*W)),Ge=!0)}let Je=Ve!==null?.5:Tn,st=H?Je:Fh.clearAngle(h.position.x,h.position.y+.05,h.position.z,dt,Je,1.57),wt=Math.min(st,1.4);if(qe=st>1.4,Math.abs(he-wt)>.001&&(he=ut.damp(he,wt,wt>he?6:yt?12:1.5,W),Ge=!0),oi=Math.max(0,oi-W*2.5),oi&&(Ge=!0),Ge||ye&&z-Cr>32){Dt.distanceToSquared(le)>9&&ge(Dt),n.target.position.set(Dt.x,0,Dt.z),n.position.copy(n.target.position).add(ft),i.position.x=Dt.x,i.position.z=Dt.z;let _t=50,Ht=Math.cos(he)*_t;if(e.position.set(Dt.x+Math.sin(dt)*Ht,Dt.y+Math.sin(he)*_t,Dt.z+Math.cos(dt)*Ht),e.lookAt(Dt),oi&&e.position.add(new V(Math.random()-.5,Math.random()-.5,0).multiplyScalar(oi*.3)),e.updateMatrixWorld(),r.render(jt,e),Ge=!1,Cr=z,qe&&!H){let Et=[];h.traverse(rn=>{rn.isMesh&&(Et.push([rn,rn.material]),rn.material=Ai)}),r.autoClear=!1,r.render(h,e),r.autoClear=!0;for(let[rn,An]of Et)rn.material=An}}Ln=requestAnimationFrame(Ja)}let Ii=Gg({scene:jt,world:Wt,ground:a,host:Zt.parentElement,say:Lr,moveTo:Fo});gf.push(Ii.rect),new URLSearchParams(location.search).has("debug")&&(window.ride={street:k,bike:h,plane:R,moveTo:Fo,board:Cf,free:No,ground:a,henry:Lt,scene:jt,pads:J,guide:Ri,camera:e,renderer:r,setTime:z=>{ne=!1,xe=z,He()},get speed(){return tt},get flight(){return H},get skyline(){return Fh},get elev(){return he},get strays(){return Qa},race:Ii}),wi(0),new ResizeObserver(At).observe(Zt),Gt(),He(),M=1,Ce=P?1:0,be(),Do();let Qa=Ug({scene:jt,ground:a,free:No}),Fh=Dg(r,jt,{x0:-150,x1:166,z0:-82,z1:214},[h,R,N,js,Me,Qa.group]);document.addEventListener("visibilitychange",()=>{Ka(),Pn.pause(document.hidden),document.hidden?(cancelAnimationFrame(Ln),Ln=0):Ln||(Ge=!0,Ln=requestAnimationFrame(Ja))}),jg(jt,h),r.compile(jt,e),d.hold(),requestAnimationFrame(Ja),Kg=async()=>{Do();let{x:z,z:W}=h.position;Dt.set(z,(Za()?.9:1.2)+a.height(z,W),W-(Za()?1.6:2)),he=Math.min(Fh.clearAngle(z,h.position.y+.05,W,dt,Tn,1.57),1.4),await d.reveal({focus:Dt.clone(),bearing:dt,elev:he}),document.body.classList.remove("intro"),Z=!0,Ge=!0,Zt.focus(),Lr(matchMedia("(pointer:coarse)").matches?ct("Tap Guide for help \xB7 Map to jump anywhere","\u9EDE\u300C\u8AAA\u660E\u300D\u770B\u64CD\u4F5C \xB7 \u300C\u5730\u5716\u300D\u5FEB\u901F\u79FB\u52D5"):ct("Press H for the guide \xB7 M for the map","\u6309 H \u6253\u958B\u8AAA\u660E\u66F8 \xB7 M \u770B\u5730\u5716"),4200)},d.progress(1),pf.ready()}hw().catch(r=>{console.error(r),pf.fail()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
