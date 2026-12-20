window.__DASHBOARD_DATA__ = {
  "generatedAt": "2026-12-20T05:30:58.878Z",
  "news": {
    "articles": [
      {
        "title": "Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents",
        "link": "https://blogs.nvidia.com/blog/developers-simulation-frontier-ai-agents/",
        "publishedAt": "Thu, 17 Dec 2026 17:00:35 +0000",
        "summary": "Turning a simulation idea into a working application means assembling assets, connecting physics and rendering, and checking that the scene behaves as intended. Developers are combining frontier AI models with NVIDIA Omniverse libraries to help carry out that work — building applications for exploring scenarios, investigating failures and improving designs. Developers direct AI agents through [&#8230;]",
        "outlet": "NVIDIA Blog",
        "outletUrl": "https://blogs.nvidia.com",
        "source": "NVIDIA 공식 기술발표",
        "sourceIds": [
          "nvidia-official-blog"
        ],
        "sourceLang": "en",
        "region": "global",
        "companyHits": [
          "NVIDIA"
        ],
        "taxonomyHits": [
          "AI에이전트",
          "NVIDIA"
        ],
        "issueCategory": "AI에이전트",
        "score": 21,
        "fullText": "Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents See how developers are combining AI agents with NVIDIA Omniverse libraries to build simulation applications, test physical behavior and guide improvements. December 17, 2026 by NVIDIA Writers 0 Comments Share Share This Article X Facebook LinkedIn Copy link Link copied! Your browser doesn't support HTML5 video. Here is a link to the video instead. Turning a simulation idea into a working application means assembling assets, connecting physics and rendering, and checking that the scene behaves as intended. Developers are combining frontier AI models with NVIDIA Omniverse libraries to help carry out that work — building applications for exploring scenarios, investigating failures and improving designs. Developers direct AI agents through natural-language instructions, review results and guide changes. Omniverse libraries provide GPU-accelerated physics, rendering and sensor simulation capabilities. Explore the projects below to see frontier AI models such as GPT-6 Astra at work, and check back for new examples from NVIDIA teams and developers across the ecosystem. &nbsp; Bring a Microduck Choir to Life in Simulation 🔗 https://blogs.nvidia.com/wp-content/uploads/2026/12/Microduck_Choir_Omniverse.mp4 &nbsp; Getting a robot choir to sing and move in sync means coordinating sound and motion. High school developer Connor Secrist turned that challenge into a holiday project: four simulated Microducks singing Christmas carols on a snowy stage. Secrist asked Claude Code, using Claude Opus 5.5, to build a browser-based Microduck synthesizer and have the robots sing “Silent Night.” He then directed the agent to build a custom extension for NVIDIA Isaac Sim and a browser-based studio for coordinating the choir’s sound and motion. Pollen Robotics’ Microduck model and control software provided the foundation for the simulated robots. The studio let him arrange songs and time the robots’ head and beak movements to the music. Early renders revealed a timing problem: The ducks’ beaks and heads drifted out of sync with the music because rendering ran slower than the song played. To fix the issue, Secrist recorded the song’s audio and the robots’ motion commands together as a single take. Within Isaac Sim, the NVIDIA Omniverse Kit timeline kept the motion commands aligned with the song as each frame rendered. To verify that the beak movements matched the words, Secrist checked short rendered sequences at specific times in the song. Isaac Sim provided physics simulation and RTX rendering, while the browser studio let Secrist adjust cameras, snowfall and lighting. Next steps include improving balance and testing a physical Microduck. Secrist estimates he spent about two days on the original singing demo and another three on the Isaac Sim version and video. He ran Isaac Sim on his PC with an NVIDIA GeForce RTX 3090 GPU and used his Claude subscription. Watch Secrist’s project walkthrough, then explore his open source demo to create a Microduck choir. &nbsp; Turn a Holiday Image Into 300,000 Simulated Dominoes 🔗 https://blogs.nvidia.com/wp-content/uploads/2026/12/Simulated_Dominoes_Omniverse.mp4 &nbsp; A field of falling dominoes gives developers a way to test how well a simulation handles thousands of interacting objects. After seeing a GPU-powered simulation with more than 2 million dominoes, developer Chungmin Liu used a holiday image to see how far he could scale his own NVIDIA Isaac Sim extension, which previously handled roughly 2,000 dominoes. Using Claude Haiku 5.5 through GitHub Copilot in Visual Studio Code, Liu directed the agent through small tasks and measurable milestones. He reviewed each change and required benchmark results before accepting performance claims. The investigation identified a bottleneck: Updating each domino’s movement separately slowed the simulation. Liu switched to OpenUSD’s PointInstancer, which lets the scene update the dominoes’ positions together while each domino still responds to physics independently. The agent wrote code and ran automated tests without opening the graphical interface. Liu then checked runs of up to 100,000 dominoes for physics errors, fallen-domino counts and overlapping objects. Next, he inspected the larger scenes visually and guided further layout changes. In one of the larger scenes, some dominoes remained standing, leaving Liu with a new problem to investigate: where the chain reaction stopped and why. The project shows how AI-assisted development can help tackle a simulation bottleneck, with benchmarks and visual checks guiding the work. Liu said the improvements used roughly $40 in GitHub Copilot AI credits. Explore Liu’s community project repository to turn an image into a domino scene and test it in Isaac Sim. &nbsp; Shake Up a Snow Globe in Simulation 🔗 https://blogs.nvidia.com/wp-content/uploads/2026/12/Snow_Globe_Simulation_Omniverse.mp4 &nbsp; Falling snow brings a winte",
        "fullSummary": "Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents See how developers are combining AI agents with NVIDIA Omniverse libraries to build simulation applications, test physical behavior and guide improvements. December 17, 2026 by NVIDIA Writers 0 Comments Share Share This Article X Facebook LinkedIn Copy link Link copied! Your browser doesn't support HTML5 video. Here is a link to the video instead.",
        "summarySource": "article"
      }
    ],
    "errors": [
      "AI 시장 전체: 503 Service Unavailable",
      "AI 시장·비즈니스: 503 Service Unavailable",
      "AI 투자·자본시장: 503 Service Unavailable",
      "AI 서비스·클라우드: 503 Service Unavailable",
      "NVIDIA 이슈: 503 Service Unavailable",
      "Google AI 이슈: 503 Service Unavailable",
      "해외 빅테크 국내 보도: 503 Service Unavailable",
      "해외 AI반도체: 503 Service Unavailable",
      "해외 정책·투자: 503 Service Unavailable",
      "국내 NPU 기업: 503 Service Unavailable",
      "리벨리온: 503 Service Unavailable",
      "퓨리오사AI: 503 Service Unavailable",
      "하이퍼엑셀: 503 Service Unavailable",
      "하이퍼엑셀 확장: 503 Service Unavailable",
      "HyperAccel global: 503 Service Unavailable",
      "딥엑스: 503 Service Unavailable",
      "모빌린트: 503 Service Unavailable",
      "모빌린트 확장: 503 Service Unavailable",
      "Mobilint global: 503 Service Unavailable",
      "국내 AI 시장: 503 Service Unavailable",
      "국내 AI 정책: 503 Service Unavailable",
      "NIPA·과기정통부 정책: 503 Service Unavailable",
      "과기정통부 AI반도체: 503 Service Unavailable",
      "NIPA AI반도체: 503 Service Unavailable",
      "AI반도체 공공사업: 503 Service Unavailable",
      "정부 NPU 정책·예산: 503 Service Unavailable",
      "지자체 NPU 정책·사업: 429 Too Many Requests",
      "지역 NPU 국비·실증: 503 Service Unavailable",
      "공공·지역기관 NPU 수요: 503 Service Unavailable",
      "가속기 운영 SW: 503 Service Unavailable",
      "메모리·패키징·인터커넥트: 503 Service Unavailable",
      "국내 메모리·AI 인프라: 503 Service Unavailable",
      "정부·공공기관 공식자료: 503 Service Unavailable",
      "반도체 기업 공식발표: 503 Service Unavailable",
      "국산 NPU 실증·협력: 503 Service Unavailable",
      "AI반도체 정책금융·집행: 503 Service Unavailable",
      "지역 AI·반도체 산업금융: 503 Service Unavailable",
      "AI반도체 시장·수급: 503 Service Unavailable",
      "국내 가속기 운영 SW 보도: 503 Service Unavailable",
      "글로벌 기업·한국 반도체 협력: 503 Service Unavailable",
      "반도체 클러스터·정책 실행: 503 Service Unavailable",
      "AI칩·SW 전략적 인수·제휴: 503 Service Unavailable",
      "글로벌 가속기 전략적 거래: 503 Service Unavailable"
    ]
  },
  "market": {
    "equities": [
      {
        "symbol": "NVDA",
        "name": "NVIDIA",
        "market": "US",
        "price": 141.22,
        "currency": "USD",
        "changePct": -6.452040275569693,
        "previousClose": 150.96,
        "marketTime": "2026-12-18T21:00:01.000Z",
        "closes": [
          145.97999572753906,
          125.52999877929688,
          165.0500030517578,
          155.3800048828125,
          149.3000030517578,
          150.49000549316406,
          152.5500030517578,
          156.6699981689453,
          151.72000122070312,
          150.57000732421875,
          138.80999755859375,
          130.8699951171875,
          129.86000061035156,
          132.82000732421875,
          125.56999969482422,
          127.52999877929688,
          123.62000274658203,
          119.22000122070312,
          123.27999877929688,
          137.77000427246094,
          141.22000122070312
        ],
        "candles": [
          {
            "date": "2026-11-19T14:30:00.000Z",
            "open": 152.9199981689453,
            "high": 158.1300048828125,
            "low": 145.7100067138672,
            "close": 145.97999572753906
          },
          {
            "date": "2026-11-20T14:30:00.000Z",
            "open": 143.52000427246094,
            "high": 143.72999572753906,
            "low": 124.5,
            "close": 125.52999877929688
          },
          {
            "date": "2026-11-23T14:30:00.000Z",
            "open": 167.0399932861328,
            "high": 171.5,
            "low": 156.92999267578125,
            "close": 165.0500030517578
          },
          {
            "date": "2026-11-24T14:30:00.000Z",
            "open": 159.10000610351562,
            "high": 159.9199981689453,
            "low": 150.5,
            "close": 155.3800048828125
          },
          {
            "date": "2026-11-25T14:30:00.000Z",
            "open": 144.05999755859375,
            "high": 150.3699951171875,
            "low": 141.1699981689453,
            "close": 149.3000030517578
          },
          {
            "date": "2026-11-27T14:30:00.000Z",
            "open": 151.89999389648438,
            "high": 151.97999572753906,
            "low": 145.38999938964844,
            "close": 150.49000549316406
          },
          {
            "date": "2026-11-30T14:30:00.000Z",
            "open": 147.32000732421875,
            "high": 153.47000122070312,
            "low": 146.8800048828125,
            "close": 152.5500030517578
          },
          {
            "date": "2026-12-01T14:30:00.000Z",
            "open": 157.0399932861328,
            "high": 159.97999572753906,
            "low": 155.57000732421875,
            "close": 156.6699981689453
          },
          {
            "date": "2026-12-02T14:30:00.000Z",
            "open": 153.10000610351562,
            "high": 153.42999267578125,
            "low": 149.22000122070312,
            "close": 151.72000122070312
          },
          {
            "date": "2026-12-03T14:30:00.000Z",
            "open": 146.1699981689453,
            "high": 152.3300018310547,
            "low": 146.10000610351562,
            "close": 150.57000732421875
          },
          {
            "date": "2026-12-04T14:30:00.000Z",
            "open": 140.0500030517578,
            "high": 141.17999267578125,
            "low": 136.50999450683594,
            "close": 138.80999755859375
          },
          {
            "date": "2026-12-07T14:30:00.000Z",
            "open": 129.67999267578125,
            "high": 132.4600067138672,
            "low": 126.54000091552734,
            "close": 130.8699951171875
          },
          {
            "date": "2026-12-08T14:30:00.000Z",
            "open": 130.77000427246094,
            "high": 132.92999267578125,
            "low": 128.75,
            "close": 129.86000061035156
          },
          {
            "date": "2026-12-09T14:30:00.000Z",
            "open": 129.9600067138672,
            "high": 134.38999938964844,
            "low": 128.75999450683594,
            "close": 132.82000732421875
          },
          {
            "date": "2026-12-10T14:30:00.000Z",
            "open": 130.74000549316406,
            "high": 132.88999938964844,
            "low": 125.08000183105469,
            "close": 125.56999969482422
          },
          {
            "date": "2026-12-11T14:30:00.000Z",
            "open": 125.3499984741211,
            "high": 128.9199981689453,
            "low": 123.87999725341797,
            "close": 127.52999877929688
          },
          {
            "date": "2026-12-14T14:30:00.000Z",
            "open": 127.30999755859375,
            "high": 129.6699981689453,
            "low": 123.54000091552734,
            "close": 123.62000274658203
          },
          {
            "date": "2026-12-15T14:30:00.000Z",
            "open": 123.13999938964844,
            "high": 123.56999969482422,
            "low": 119.11000061035156,
            "close": 119.22000122070312
          },
          {
            "date": "2026-12-16T14:30:00.000Z",
            "open": 121.56999969482422,
            "high": 124.44000244140625,
            "low": 118.25,
            "close": 123.27999877929688
          },
          {
            "date": "2026-12-17T14:30:00.000Z",
            "open": 130.41000366210938,
            "high": 138.4600067138672,
            "low": 130.35000610351562,
            "close": 137.77000427246094
          },
          {
            "date": "2026-12-18T14:30:00.000Z",
            "open": 137.69000244140625,
            "high": 141.72000122070312,
            "low": 134.57000732421875,
            "close": 141.22000122070312
          }
        ]
      },
      {
        "symbol": "GOOGL",
        "name": "Alphabet",
        "market": "US",
        "price": 282.49,
        "currency": "USD",
        "changePct": 0.0177028749468954,
        "previousClose": 282.44,
        "marketTime": "2026-12-18T21:00:02.000Z",
        "closes": [
          272.6600036621094,
          265.2900085449219,
          282.1000061035156,
          279.04998779296875,
          273.1000061035156,
          274.9599914550781,
          295.1600036621094,
          299.9800109863281,
          291.6300048828125,
          291.7099914550781,
          285.3900146484375,
          287.75,
          284.54998779296875,
          282.5400085449219,
          271.9800109863281,
          268.8500061035156,
          266.5899963378906,
          262.57000732421875,
          266,
          279.9200134277344,
          282.489990234375
        ],
        "candles": [
          {
            "date": "2026-11-19T14:30:00.000Z",
            "open": 294.29998779296875,
            "high": 295.42999267578125,
            "low": 272.3599853515625,
            "close": 272.6600036621094
          },
          {
            "date": "2026-11-20T14:30:00.000Z",
            "open": 274.5,
            "high": 283.1499938964844,
            "low": 264.2200012207031,
            "close": 265.2900085449219
          },
          {
            "date": "2026-11-23T14:30:00.000Z",
            "open": 284.2799987792969,
            "high": 285.1400146484375,
            "low": 275.3599853515625,
            "close": 282.1000061035156
          },
          {
            "date": "2026-11-24T14:30:00.000Z",
            "open": 281.6000061035156,
            "high": 281.7799987792969,
            "low": 276.0299987792969,
            "close": 279.04998779296875
          },
          {
            "date": "2026-11-25T14:30:00.000Z",
            "open": 265.1000061035156,
            "high": 273.6199951171875,
            "low": 262.7300109863281,
            "close": 273.1000061035156
          },
          {
            "date": "2026-11-27T14:30:00.000Z",
            "open": 279.1400146484375,
            "high": 279.5799865722656,
            "low": 270.0299987792969,
            "close": 274.9599914550781
          },
          {
            "date": "2026-11-30T14:30:00.000Z",
            "open": 278.4599914550781,
            "high": 296,
            "low": 278.29998779296875,
            "close": 295.1600036621094
          },
          {
            "date": "2026-12-01T14:30:00.000Z",
            "open": 295.2900085449219,
            "high": 301.67999267578125,
            "low": 294.54998779296875,
            "close": 299.9800109863281
          },
          {
            "date": "2026-12-02T14:30:00.000Z",
            "open": 298.4200134277344,
            "high": 299.94000244140625,
            "low": 290.79998779296875,
            "close": 291.6300048828125
          },
          {
            "date": "2026-12-03T14:30:00.000Z",
            "open": 289.9100036621094,
            "high": 292.1499938964844,
            "low": 288.7699890136719,
            "close": 291.7099914550781
          },
          {
            "date": "2026-12-04T14:30:00.000Z",
            "open": 289.5299987792969,
            "high": 294.4200134277344,
            "low": 283.3399963378906,
            "close": 285.3900146484375
          },
          {
            "date": "2026-12-07T14:30:00.000Z",
            "open": 290.5199890136719,
            "high": 291.760009765625,
            "low": 286.739990234375,
            "close": 287.75
          },
          {
            "date": "2026-12-08T14:30:00.000Z",
            "open": 289.6199951171875,
            "high": 290.3900146484375,
            "low": 283.8699951171875,
            "close": 284.54998779296875
          },
          {
            "date": "2026-12-09T14:30:00.000Z",
            "open": 284.42999267578125,
            "high": 285.1199951171875,
            "low": 278.3599853515625,
            "close": 282.5400085449219
          },
          {
            "date": "2026-12-10T14:30:00.000Z",
            "open": 279.3699951171875,
            "high": 282.2900085449219,
            "low": 270.55999755859375,
            "close": 271.9800109863281
          },
          {
            "date": "2026-12-11T14:30:00.000Z",
            "open": 266.2200012207031,
            "high": 269.7200012207031,
            "low": 262.07000732421875,
            "close": 268.8500061035156
          },
          {
            "date": "2026-12-14T14:30:00.000Z",
            "open": 270,
            "high": 275.2799987792969,
            "low": 266.57000732421875,
            "close": 266.5899963378906
          },
          {
            "date": "2026-12-15T14:30:00.000Z",
            "open": 268.8399963378906,
            "high": 270.32000732421875,
            "low": 262.2300109863281,
            "close": 262.57000732421875
          },
          {
            "date": "2026-12-16T14:30:00.000Z",
            "open": 263.2900085449219,
            "high": 266.760009765625,
            "low": 259,
            "close": 266
          },
          {
            "date": "2026-12-17T14:30:00.000Z",
            "open": 271.0899963378906,
            "high": 280.8500061035156,
            "low": 270.9100036621094,
            "close": 279.9200134277344
          },
          {
            "date": "2026-12-18T14:30:00.000Z",
            "open": 279.32000732421875,
            "high": 283.2699890136719,
            "low": 276.0299987792969,
            "close": 282.489990234375
          }
        ]
      },
      {
        "symbol": "AMD",
        "name": "AMD",
        "market": "US",
        "price": 512.84,
        "currency": "USD",
        "changePct": -3.2632889425434706,
        "previousClose": 530.14,
        "marketTime": "2026-12-18T21:00:02.000Z",
        "closes": [
          489.19000244140625,
          424.3900146484375,
          453.4599914550781,
          413.2699890136719,
          406.0299987792969,
          424.5400085449219,
          427.7799987792969,
          463.70001220703125,
          457.75,
          490.42999267578125,
          451.1400146484375,
          428.69000244140625,
          418.9599914550781,
          437.8500061035156,
          407.45001220703125,
          420.2799987792969,
          408.5,
          415.7900085449219,
          454.45001220703125,
          507.17999267578125,
          512.8400268554688
        ],
        "candles": [
          {
            "date": "2026-11-19T14:30:00.000Z",
            "open": 542.1699829101562,
            "high": 555.010009765625,
            "low": 470.55999755859375,
            "close": 489.19000244140625
          },
          {
            "date": "2026-11-20T14:30:00.000Z",
            "open": 471.7300109863281,
            "high": 474.7900085449219,
            "low": 418.760009765625,
            "close": 424.3900146484375
          },
          {
            "date": "2026-11-23T14:30:00.000Z",
            "open": 476.9200134277344,
            "high": 477.75,
            "low": 432.010009765625,
            "close": 453.4599914550781
          },
          {
            "date": "2026-11-24T14:30:00.000Z",
            "open": 425.1300048828125,
            "high": 428.8699951171875,
            "low": 396.010009765625,
            "close": 413.2699890136719
          },
          {
            "date": "2026-11-25T14:30:00.000Z",
            "open": 382.8900146484375,
            "high": 407.7699890136719,
            "low": 370.3999938964844,
            "close": 406.0299987792969
          },
          {
            "date": "2026-11-27T14:30:00.000Z",
            "open": 420.2699890136719,
            "high": 426.8800048828125,
            "low": 398.5899963378906,
            "close": 424.5400085449219
          },
          {
            "date": "2026-11-30T14:30:00.000Z",
            "open": 434.2900085449219,
            "high": 437.32000732421875,
            "low": 426.4700012207031,
            "close": 427.7799987792969
          },
          {
            "date": "2026-12-01T14:30:00.000Z",
            "open": 438.9700012207031,
            "high": 467.6600036621094,
            "low": 434.67999267578125,
            "close": 463.70001220703125
          },
          {
            "date": "2026-12-02T14:30:00.000Z",
            "open": 453.95001220703125,
            "high": 469.6400146484375,
            "low": 452.0799865722656,
            "close": 457.75
          },
          {
            "date": "2026-12-03T14:30:00.000Z",
            "open": 465.1300048828125,
            "high": 492.7699890136719,
            "low": 464.7200012207031,
            "close": 490.42999267578125
          },
          {
            "date": "2026-12-04T14:30:00.000Z",
            "open": 465.19000244140625,
            "high": 466,
            "low": 441.3500061035156,
            "close": 451.1400146484375
          },
          {
            "date": "2026-12-07T14:30:00.000Z",
            "open": 425.5199890136719,
            "high": 431.9700012207031,
            "low": 417.7200012207031,
            "close": 428.69000244140625
          },
          {
            "date": "2026-12-08T14:30:00.000Z",
            "open": 433.2799987792969,
            "high": 433.5899963378906,
            "low": 414.67999267578125,
            "close": 418.9599914550781
          },
          {
            "date": "2026-12-09T14:30:00.000Z",
            "open": 415.8500061035156,
            "high": 438.2799987792969,
            "low": 414.6700134277344,
            "close": 437.8500061035156
          },
          {
            "date": "2026-12-10T14:30:00.000Z",
            "open": 429.6000061035156,
            "high": 446.5,
            "low": 404.1000061035156,
            "close": 407.45001220703125
          },
          {
            "date": "2026-12-11T14:30:00.000Z",
            "open": 408.45001220703125,
            "high": 424.3999938964844,
            "low": 402.69000244140625,
            "close": 420.2799987792969
          },
          {
            "date": "2026-12-14T14:30:00.000Z",
            "open": 417.7200012207031,
            "high": 438.9800109863281,
            "low": 407.7799987792969,
            "close": 408.5
          },
          {
            "date": "2026-12-15T14:30:00.000Z",
            "open": 410.5899963378906,
            "high": 426.25,
            "low": 403.69000244140625,
            "close": 415.7900085449219
          },
          {
            "date": "2026-12-16T14:30:00.000Z",
            "open": 444.7099914550781,
            "high": 460.44000244140625,
            "low": 429.7300109863281,
            "close": 454.45001220703125
          },
          {
            "date": "2026-12-17T14:30:00.000Z",
            "open": 473.0899963378906,
            "high": 509.3800048828125,
            "low": 471.9200134277344,
            "close": 507.17999267578125
          },
          {
            "date": "2026-12-18T14:30:00.000Z",
            "open": 502.1000061035156,
            "high": 515.6400146484375,
            "low": 491.2300109863281,
            "close": 512.8400268554688
          }
        ]
      },
      {
        "symbol": "AVGO",
        "name": "Broadcom",
        "market": "US",
        "price": 391.05,
        "currency": "USD",
        "changePct": 10.450501341618414,
        "previousClose": 354.05,
        "marketTime": "2026-12-18T21:00:01.000Z",
        "closes": [
          346.6499938964844,
          304.4100036621094,
          313.54998779296875,
          301.0799865722656,
          300.8599853515625,
          312.3399963378906,
          324.29998779296875,
          341.8599853515625,
          340.3599853515625,
          344.0799865722656,
          317.17999267578125,
          310.2200012207031,
          312.0400085449219,
          316.3699951171875,
          322.6600036621094,
          350.79998779296875,
          348.1199951171875,
          349.95001220703125,
          360.67999267578125,
          389.04998779296875,
          391.04998779296875
        ],
        "candles": [
          {
            "date": "2026-11-19T14:30:00.000Z",
            "open": 362.94000244140625,
            "high": 369.260009765625,
            "low": 345,
            "close": 346.6499938964844
          },
          {
            "date": "2026-11-20T14:30:00.000Z",
            "open": 343.010009765625,
            "high": 343.010009765625,
            "low": 301.0199890136719,
            "close": 304.4100036621094
          },
          {
            "date": "2026-11-23T14:30:00.000Z",
            "open": 320.8599853515625,
            "high": 324.4599914550781,
            "low": 304.55999755859375,
            "close": 313.54998779296875
          },
          {
            "date": "2026-11-24T14:30:00.000Z",
            "open": 301.2900085449219,
            "high": 309.17999267578125,
            "low": 297.79998779296875,
            "close": 301.0799865722656
          },
          {
            "date": "2026-11-25T14:30:00.000Z",
            "open": 286.9800109863281,
            "high": 301.2699890136719,
            "low": 278,
            "close": 300.8599853515625
          },
          {
            "date": "2026-11-27T14:30:00.000Z",
            "open": 305.2099914550781,
            "high": 313.1300048828125,
            "low": 304.75,
            "close": 312.3399963378906
          },
          {
            "date": "2026-11-30T14:30:00.000Z",
            "open": 323.0299987792969,
            "high": 329.82000732421875,
            "low": 318.79998779296875,
            "close": 324.29998779296875
          },
          {
            "date": "2026-12-01T14:30:00.000Z",
            "open": 332.510009765625,
            "high": 346.05999755859375,
            "low": 330,
            "close": 341.8599853515625
          },
          {
            "date": "2026-12-02T14:30:00.000Z",
            "open": 340.0400085449219,
            "high": 343.8800048828125,
            "low": 334.92999267578125,
            "close": 340.3599853515625
          },
          {
            "date": "2026-12-03T14:30:00.000Z",
            "open": 343.57000732421875,
            "high": 345.6700134277344,
            "low": 337.80999755859375,
            "close": 344.0799865722656
          },
          {
            "date": "2026-12-04T14:30:00.000Z",
            "open": 328.0299987792969,
            "high": 328.9200134277344,
            "low": 312.79998779296875,
            "close": 317.17999267578125
          },
          {
            "date": "2026-12-07T14:30:00.000Z",
            "open": 306.6300048828125,
            "high": 311.5,
            "low": 300.75,
            "close": 310.2200012207031
          },
          {
            "date": "2026-12-08T14:30:00.000Z",
            "open": 311.9100036621094,
            "high": 315.1000061035156,
            "low": 305.54998779296875,
            "close": 312.0400085449219
          },
          {
            "date": "2026-12-09T14:30:00.000Z",
            "open": 311.55999755859375,
            "high": 318.04998779296875,
            "low": 306.69000244140625,
            "close": 316.3699951171875
          },
          {
            "date": "2026-12-10T14:30:00.000Z",
            "open": 323.9200134277344,
            "high": 345.70001220703125,
            "low": 322.0299987792969,
            "close": 322.6600036621094
          },
          {
            "date": "2026-12-11T14:30:00.000Z",
            "open": 330.0199890136719,
            "high": 353.2200012207031,
            "low": 329.5,
            "close": 350.79998779296875
          },
          {
            "date": "2026-12-14T14:30:00.000Z",
            "open": 353.0199890136719,
            "high": 366.1700134277344,
            "low": 348.07000732421875,
            "close": 348.1199951171875
          },
          {
            "date": "2026-12-15T14:30:00.000Z",
            "open": 352.44000244140625,
            "high": 359.2200012207031,
            "low": 349.7099914550781,
            "close": 349.95001220703125
          },
          {
            "date": "2026-12-16T14:30:00.000Z",
            "open": 362.94000244140625,
            "high": 368.5199890136719,
            "low": 352.07000732421875,
            "close": 360.67999267578125
          },
          {
            "date": "2026-12-17T14:30:00.000Z",
            "open": 369.9100036621094,
            "high": 389.6400146484375,
            "low": 368,
            "close": 389.04998779296875
          },
          {
            "date": "2026-12-18T14:30:00.000Z",
            "open": 385.5899963378906,
            "high": 395,
            "low": 381.9599914550781,
            "close": 391.04998779296875
          }
        ]
      },
      {
        "symbol": "TSM",
        "name": "TSMC ADR",
        "market": "US",
        "price": 355.06,
        "currency": "USD",
        "changePct": -2.084827091721362,
        "previousClose": 362.62,
        "marketTime": "2026-12-18T21:00:02.000Z",
        "closes": [
          352.0899963378906,
          318.7099914550781,
          363.6000061035156,
          349.20001220703125,
          342.3399963378906,
          353.3399963378906,
          365.3699951171875,
          378.32000732421875,
          370.6099853515625,
          376.04998779296875,
          358.4100036621094,
          340.79998779296875,
          337.6400146484375,
          341.42999267578125,
          324.260009765625,
          330.9700012207031,
          323.20001220703125,
          317.4100036621094,
          333.3999938964844,
          357.07000732421875,
          355.05999755859375
        ],
        "candles": [
          {
            "date": "2026-11-19T14:30:00.000Z",
            "open": 369.55999755859375,
            "high": 374.7699890136719,
            "low": 351.1400146484375,
            "close": 352.0899963378906
          },
          {
            "date": "2026-11-20T14:30:00.000Z",
            "open": 338.239990234375,
            "high": 343.75,
            "low": 318.4800109863281,
            "close": 318.7099914550781
          },
          {
            "date": "2026-11-23T14:30:00.000Z",
            "open": 385.489990234375,
            "high": 386.8999938964844,
            "low": 361.6600036621094,
            "close": 363.6000061035156
          },
          {
            "date": "2026-11-24T14:30:00.000Z",
            "open": 356.4700012207031,
            "high": 357.20001220703125,
            "low": 339.7300109863281,
            "close": 349.20001220703125
          },
          {
            "date": "2026-11-25T14:30:00.000Z",
            "open": 329.1300048828125,
            "high": 343.1700134277344,
            "low": 321.1000061035156,
            "close": 342.3399963378906
          },
          {
            "date": "2026-11-27T14:30:00.000Z",
            "open": 352.6400146484375,
            "high": 354.3599853515625,
            "low": 344.6000061035156,
            "close": 353.3399963378906
          },
          {
            "date": "2026-11-30T14:30:00.000Z",
            "open": 366,
            "high": 369.69000244140625,
            "low": 362.79998779296875,
            "close": 365.3699951171875
          },
          {
            "date": "2026-12-01T14:30:00.000Z",
            "open": 371.3599853515625,
            "high": 379.239990234375,
            "low": 367.8999938964844,
            "close": 378.32000732421875
          },
          {
            "date": "2026-12-02T14:30:00.000Z",
            "open": 373.0199890136719,
            "high": 375.70001220703125,
            "low": 365.510009765625,
            "close": 370.6099853515625
          },
          {
            "date": "2026-12-03T14:30:00.000Z",
            "open": 372.260009765625,
            "high": 381.8699951171875,
            "low": 372.1300048828125,
            "close": 376.04998779296875
          },
          {
            "date": "2026-12-04T14:30:00.000Z",
            "open": 360.4200134277344,
            "high": 363.92999267578125,
            "low": 356.3399963378906,
            "close": 358.4100036621094
          },
          {
            "date": "2026-12-07T14:30:00.000Z",
            "open": 342.9700012207031,
            "high": 346.25,
            "low": 337.6700134277344,
            "close": 340.79998779296875
          },
          {
            "date": "2026-12-08T14:30:00.000Z",
            "open": 343.3500061035156,
            "high": 347.6499938964844,
            "low": 337.4200134277344,
            "close": 337.6400146484375
          },
          {
            "date": "2026-12-09T14:30:00.000Z",
            "open": 338.8800048828125,
            "high": 342.29998779296875,
            "low": 332.29998779296875,
            "close": 341.42999267578125
          },
          {
            "date": "2026-12-10T14:30:00.000Z",
            "open": 334.5,
            "high": 340.5799865722656,
            "low": 323.6600036621094,
            "close": 324.260009765625
          },
          {
            "date": "2026-12-11T14:30:00.000Z",
            "open": 323.2099914550781,
            "high": 332.07000732421875,
            "low": 321.80999755859375,
            "close": 330.9700012207031
          },
          {
            "date": "2026-12-14T14:30:00.000Z",
            "open": 330.0400085449219,
            "high": 335.4599914550781,
            "low": 322.9599914550781,
            "close": 323.20001220703125
          },
          {
            "date": "2026-12-15T14:30:00.000Z",
            "open": 321.3900146484375,
            "high": 325.760009765625,
            "low": 317.29998779296875,
            "close": 317.4100036621094
          },
          {
            "date": "2026-12-16T14:30:00.000Z",
            "open": 328.20001220703125,
            "high": 335.94000244140625,
            "low": 326.0899963378906,
            "close": 333.3999938964844
          },
          {
            "date": "2026-12-17T14:30:00.000Z",
            "open": 344.80999755859375,
            "high": 357.82000732421875,
            "low": 343.6000061035156,
            "close": 357.07000732421875
          },
          {
            "date": "2026-12-18T14:30:00.000Z",
            "open": 352.739990234375,
            "high": 357.80999755859375,
            "low": 348.32000732421875,
            "close": 355.05999755859375
          }
        ]
      },
      {
        "symbol": "ARM",
        "name": "Arm",
        "market": "US",
        "price": 195.25,
        "currency": "USD",
        "changePct": 6.834099365287814,
        "previousClose": 182.76,
        "marketTime": "2026-12-18T21:00:01.000Z",
        "closes": [
          177.1699981689453,
          152.1999969482422,
          176.6699981689453,
          161.55999755859375,
          161.50999450683594,
          171.5500030517578,
          171.32000732421875,
          179.47999572753906,
          173.82000732421875,
          179.6300048828125,
          161.38999938964844,
          153.85000610351562,
          153.42999267578125,
          161.13999938964844,
          152.1199951171875,
          156.9499969482422,
          151.89999389648438,
          156.44000244140625,
          170.7899932861328,
          192.60000610351562,
          195.25
        ],
        "candles": [
          {
            "date": "2026-11-19T14:30:00.000Z",
            "open": 190.14999389648438,
            "high": 190.6490020751953,
            "low": 176.47000122070312,
            "close": 177.1699981689453
          },
          {
            "date": "2026-11-20T14:30:00.000Z",
            "open": 169.07000732421875,
            "high": 170.6750030517578,
            "low": 150.3699951171875,
            "close": 152.1999969482422
          },
          {
            "date": "2026-11-23T14:30:00.000Z",
            "open": 183.02000427246094,
            "high": 183.5800018310547,
            "low": 171.1999969482422,
            "close": 176.6699981689453
          },
          {
            "date": "2026-11-24T14:30:00.000Z",
            "open": 169.08999633789062,
            "high": 170.33999633789062,
            "low": 157.25,
            "close": 161.55999755859375
          },
          {
            "date": "2026-11-25T14:30:00.000Z",
            "open": 149.5449981689453,
            "high": 163.28500366210938,
            "low": 143.5500030517578,
            "close": 161.50999450683594
          },
          {
            "date": "2026-11-27T14:30:00.000Z",
            "open": 171.17999267578125,
            "high": 171.77999877929688,
            "low": 161.1199951171875,
            "close": 171.5500030517578
          },
          {
            "date": "2026-11-30T14:30:00.000Z",
            "open": 176.00999450683594,
            "high": 178.1199951171875,
            "low": 168.33999633789062,
            "close": 171.32000732421875
          },
          {
            "date": "2026-12-01T14:30:00.000Z",
            "open": 176.6649932861328,
            "high": 181.99000549316406,
            "low": 172.64300537109375,
            "close": 179.47999572753906
          },
          {
            "date": "2026-12-02T14:30:00.000Z",
            "open": 173.24000549316406,
            "high": 179.52000427246094,
            "low": 172.9600067138672,
            "close": 173.82000732421875
          },
          {
            "date": "2026-12-03T14:30:00.000Z",
            "open": 174.6199951171875,
            "high": 185.8699951171875,
            "low": 174.11000061035156,
            "close": 179.6300048828125
          },
          {
            "date": "2026-12-04T14:30:00.000Z",
            "open": 164.77000427246094,
            "high": 165.36000061035156,
            "low": 159.6199951171875,
            "close": 161.38999938964844
          },
          {
            "date": "2026-12-07T14:30:00.000Z",
            "open": 154.49000549316406,
            "high": 156.73899841308594,
            "low": 150.3300018310547,
            "close": 153.85000610351562
          },
          {
            "date": "2026-12-08T14:30:00.000Z",
            "open": 155.52999877929688,
            "high": 156,
            "low": 148.6999969482422,
            "close": 153.42999267578125
          },
          {
            "date": "2026-12-09T14:30:00.000Z",
            "open": 152.61000061035156,
            "high": 161.3300018310547,
            "low": 152.2899932861328,
            "close": 161.13999938964844
          },
          {
            "date": "2026-12-10T14:30:00.000Z",
            "open": 157.75,
            "high": 165.38999938964844,
            "low": 151.9149932861328,
            "close": 152.1199951171875
          },
          {
            "date": "2026-12-11T14:30:00.000Z",
            "open": 152.82000732421875,
            "high": 158.57000732421875,
            "low": 148.69000244140625,
            "close": 156.9499969482422
          },
          {
            "date": "2026-12-14T14:30:00.000Z",
            "open": 156.11000061035156,
            "high": 162.28500366210938,
            "low": 151.5800018310547,
            "close": 151.89999389648438
          },
          {
            "date": "2026-12-15T14:30:00.000Z",
            "open": 154.4499969482422,
            "high": 162.8280029296875,
            "low": 154.16000366210938,
            "close": 156.44000244140625
          },
          {
            "date": "2026-12-16T14:30:00.000Z",
            "open": 168.75,
            "high": 173.30999755859375,
            "low": 162.4770050048828,
            "close": 170.7899932861328
          },
          {
            "date": "2026-12-17T14:30:00.000Z",
            "open": 181.89500427246094,
            "high": 192.77000427246094,
            "low": 181.22000122070312,
            "close": 192.60000610351562
          },
          {
            "date": "2026-12-18T14:30:00.000Z",
            "open": 186.5,
            "high": 195.3280029296875,
            "low": 185.9199981689453,
            "close": 195.25
          }
        ]
      },
      {
        "symbol": "MU",
        "name": "Micron",
        "market": "US",
        "price": 806.37,
        "currency": "USD",
        "changePct": 14.33493555659535,
        "previousClose": 705.27,
        "marketTime": "2026-12-18T21:00:01.000Z",
        "closes": [
          690.4400024414062,
          594.510009765625,
          707.7000122070312,
          629.7899780273438,
          601.25,
          646.9500122070312,
          690.4600219726562,
          731.5800170898438,
          719.510009765625,
          761.0999755859375,
          727.0800170898438,
          678.1199951171875,
          665.1500244140625,
          739.0800170898438,
          709.77001953125,
          756.75,
          739.6500244140625,
          743.260009765625,
          801.7899780273438,
          859.8099975585938,
          806.3699951171875
        ],
        "candles": [
          {
            "date": "2026-11-19T14:30:00.000Z",
            "open": 740.3300170898438,
            "high": 760.010009765625,
            "low": 689.280029296875,
            "close": 690.4400024414062
          },
          {
            "date": "2026-11-20T14:30:00.000Z",
            "open": 665.4600219726562,
            "high": 669,
            "low": 585.25,
            "close": 594.510009765625
          },
          {
            "date": "2026-11-23T14:30:00.000Z",
            "open": 690.719970703125,
            "high": 720.6900024414062,
            "low": 666.6599731445312,
            "close": 707.7000122070312
          },
          {
            "date": "2026-11-24T14:30:00.000Z",
            "open": 669.3900146484375,
            "high": 672.0700073242188,
            "low": 622.219970703125,
            "close": 629.7899780273438
          },
          {
            "date": "2026-11-25T14:30:00.000Z",
            "open": 574.9600219726562,
            "high": 604.9500122070312,
            "low": 548.1300048828125,
            "close": 601.25
          },
          {
            "date": "2026-11-27T14:30:00.000Z",
            "open": 630.1300048828125,
            "high": 654.4400024414062,
            "low": 607.27001953125,
            "close": 646.9500122070312
          },
          {
            "date": "2026-11-30T14:30:00.000Z",
            "open": 674.75,
            "high": 703.5,
            "low": 669.8400268554688,
            "close": 690.4600219726562
          },
          {
            "date": "2026-12-01T14:30:00.000Z",
            "open": 707.5800170898438,
            "high": 738.2999877929688,
            "low": 686.6400146484375,
            "close": 731.5800170898438
          },
          {
            "date": "2026-12-02T14:30:00.000Z",
            "open": 713.5499877929688,
            "high": 759.719970703125,
            "low": 712.9299926757812,
            "close": 719.510009765625
          },
          {
            "date": "2026-12-03T14:30:00.000Z",
            "open": 738.469970703125,
            "high": 774.7999877929688,
            "low": 736.010009765625,
            "close": 761.0999755859375
          },
          {
            "date": "2026-12-04T14:30:00.000Z",
            "open": 719.5,
            "high": 743.4299926757812,
            "low": 705.6099853515625,
            "close": 727.0800170898438
          },
          {
            "date": "2026-12-07T14:30:00.000Z",
            "open": 682.1300048828125,
            "high": 682.1300048828125,
            "low": 653.8800048828125,
            "close": 678.1199951171875
          },
          {
            "date": "2026-12-08T14:30:00.000Z",
            "open": 682.3099975585938,
            "high": 688.5599975585938,
            "low": 658.3499755859375,
            "close": 665.1500244140625
          },
          {
            "date": "2026-12-09T14:30:00.000Z",
            "open": 664.6500244140625,
            "high": 739.760009765625,
            "low": 664.010009765625,
            "close": 739.0800170898438
          },
          {
            "date": "2026-12-10T14:30:00.000Z",
            "open": 725.6099853515625,
            "high": 776.72998046875,
            "low": 705,
            "close": 709.77001953125
          },
          {
            "date": "2026-12-11T14:30:00.000Z",
            "open": 727.780029296875,
            "high": 764.4199829101562,
            "low": 719.5599975585938,
            "close": 756.75
          },
          {
            "date": "2026-12-14T14:30:00.000Z",
            "open": 765.260009765625,
            "high": 806.3400268554688,
            "low": 738.27001953125,
            "close": 739.6500244140625
          },
          {
            "date": "2026-12-15T14:30:00.000Z",
            "open": 757.4000244140625,
            "high": 776.5900268554688,
            "low": 742,
            "close": 743.260009765625
          },
          {
            "date": "2026-12-16T14:30:00.000Z",
            "open": 788.4400024414062,
            "high": 811.1099853515625,
            "low": 777.7000122070312,
            "close": 801.7899780273438
          },
          {
            "date": "2026-12-17T14:30:00.000Z",
            "open": 816.6500244140625,
            "high": 877,
            "low": 811.6699829101562,
            "close": 859.8099975585938
          },
          {
            "date": "2026-12-18T14:30:00.000Z",
            "open": 797.8800048828125,
            "high": 812.739990234375,
            "low": 764.3800048828125,
            "close": 806.3699951171875
          }
        ]
      },
      {
        "symbol": "SMCI",
        "name": "Supermicro",
        "market": "US",
        "price": 26.06,
        "currency": "USD",
        "changePct": 6.934755847353294,
        "previousClose": 24.37,
        "marketTime": "2026-12-18T21:00:00.000Z",
        "closes": [
          23.84000015258789,
          21.649999618530273,
          24.530000686645508,
          22.6200008392334,
          23.309999465942383,
          23.760000228881836,
          23.780000686645508,
          25.6299991607666,
          25.579999923706055,
          25.93000030517578,
          24.530000686645508,
          23.079999923706055,
          22.34000015258789,
          23.8700008392334,
          22.3700008392334,
          21.579999923706055,
          21.200000762939453,
          21.09000015258789,
          23.040000915527344,
          25.440000534057617,
          26.059999465942383
        ],
        "candles": [
          {
            "date": "2026-11-19T14:30:00.000Z",
            "open": 25.299999237060547,
            "high": 25.81999969482422,
            "low": 23.709999084472656,
            "close": 23.84000015258789
          },
          {
            "date": "2026-11-20T14:30:00.000Z",
            "open": 23.100000381469727,
            "high": 23.520000457763672,
            "low": 21.469999313354492,
            "close": 21.649999618530273
          },
          {
            "date": "2026-11-23T14:30:00.000Z",
            "open": 26.270000457763672,
            "high": 26.3700008392334,
            "low": 24.149999618530273,
            "close": 24.530000686645508
          },
          {
            "date": "2026-11-24T14:30:00.000Z",
            "open": 23.760000228881836,
            "high": 23.860000610351562,
            "low": 22.149999618530273,
            "close": 22.6200008392334
          },
          {
            "date": "2026-11-25T14:30:00.000Z",
            "open": 21.309999465942383,
            "high": 23.350000381469727,
            "low": 21.020000457763672,
            "close": 23.309999465942383
          },
          {
            "date": "2026-11-27T14:30:00.000Z",
            "open": 24.139999389648438,
            "high": 24.190000534057617,
            "low": 22.90999984741211,
            "close": 23.760000228881836
          },
          {
            "date": "2026-11-30T14:30:00.000Z",
            "open": 24.239999771118164,
            "high": 24.3700008392334,
            "low": 23.489999771118164,
            "close": 23.780000686645508
          },
          {
            "date": "2026-12-01T14:30:00.000Z",
            "open": 24.389999389648438,
            "high": 25.84000015258789,
            "low": 24.280000686645508,
            "close": 25.6299991607666
          },
          {
            "date": "2026-12-02T14:30:00.000Z",
            "open": 24.969999313354492,
            "high": 25.969999313354492,
            "low": 24.860000610351562,
            "close": 25.579999923706055
          },
          {
            "date": "2026-12-03T14:30:00.000Z",
            "open": 25.969999313354492,
            "high": 26.739999771118164,
            "low": 25.3799991607666,
            "close": 25.93000030517578
          },
          {
            "date": "2026-12-04T14:30:00.000Z",
            "open": 24.700000762939453,
            "high": 25.06999969482422,
            "low": 23.729999542236328,
            "close": 24.530000686645508
          },
          {
            "date": "2026-12-07T14:30:00.000Z",
            "open": 23.59000015258789,
            "high": 23.59000015258789,
            "low": 22.739999771118164,
            "close": 23.079999923706055
          },
          {
            "date": "2026-12-08T14:30:00.000Z",
            "open": 23.260000228881836,
            "high": 23.290000915527344,
            "low": 20.760000228881836,
            "close": 22.34000015258789
          },
          {
            "date": "2026-12-09T14:30:00.000Z",
            "open": 22.65999984741211,
            "high": 24.059999465942383,
            "low": 22.610000610351562,
            "close": 23.8700008392334
          },
          {
            "date": "2026-12-10T14:30:00.000Z",
            "open": 23.34000015258789,
            "high": 24.09000015258789,
            "low": 22.040000915527344,
            "close": 22.3700008392334
          },
          {
            "date": "2026-12-11T14:30:00.000Z",
            "open": 22.31999969482422,
            "high": 22.489999771118164,
            "low": 21.34000015258789,
            "close": 21.579999923706055
          },
          {
            "date": "2026-12-14T14:30:00.000Z",
            "open": 21.540000915527344,
            "high": 22.329999923706055,
            "low": 21.18000030517578,
            "close": 21.200000762939453
          },
          {
            "date": "2026-12-15T14:30:00.000Z",
            "open": 21.229999542236328,
            "high": 21.81999969482422,
            "low": 21.059999465942383,
            "close": 21.09000015258789
          },
          {
            "date": "2026-12-16T14:30:00.000Z",
            "open": 21.739999771118164,
            "high": 23.170000076293945,
            "low": 21.729999542236328,
            "close": 23.040000915527344
          },
          {
            "date": "2026-12-17T14:30:00.000Z",
            "open": 23.84000015258789,
            "high": 25.479999542236328,
            "low": 23.84000015258789,
            "close": 25.440000534057617
          },
          {
            "date": "2026-12-18T14:30:00.000Z",
            "open": 24.979999542236328,
            "high": 26.15999984741211,
            "low": 24.90999984741211,
            "close": 26.059999465942383
          }
        ]
      },
      {
        "symbol": "005930.KS",
        "name": "삼성전자",
        "market": "KR",
        "price": 178100,
        "currency": "KRW",
        "changePct": -8.52593733949666,
        "previousClose": 194700,
        "marketTime": "2026-12-18T06:30:26.000Z",
        "closes": [
          194700,
          196900,
          183100,
          177500,
          189400,
          170700,
          171300,
          179100,
          191700,
          193200,
          195500,
          201000,
          188800,
          185500,
          187000,
          182400,
          186900,
          175900,
          175500,
          171700,
          174000,
          179000,
          178100
        ],
        "candles": [
          {
            "date": "2026-11-18T00:00:00.000Z",
            "open": 196900,
            "high": 199950,
            "low": 188800,
            "close": 194700
          },
          {
            "date": "2026-11-19T00:00:00.000Z",
            "open": 196000,
            "high": 196900,
            "low": 189800,
            "close": 196900
          },
          {
            "date": "2026-11-20T00:00:00.000Z",
            "open": 188100,
            "high": 189300,
            "low": 181400,
            "close": 183100
          },
          {
            "date": "2026-11-23T00:00:00.000Z",
            "open": 177600,
            "high": 179600,
            "low": 171500,
            "close": 177500
          },
          {
            "date": "2026-11-24T00:00:00.000Z",
            "open": 193200,
            "high": 193700,
            "low": 187500,
            "close": 189400
          },
          {
            "date": "2026-11-25T00:00:00.000Z",
            "open": 178500,
            "high": 179900,
            "low": 170000,
            "close": 170700
          },
          {
            "date": "2026-11-26T00:00:00.000Z",
            "open": 172900,
            "high": 176700,
            "low": 170700,
            "close": 171300
          },
          {
            "date": "2026-11-27T00:00:00.000Z",
            "open": 171200,
            "high": 179900,
            "low": 169000,
            "close": 179100
          },
          {
            "date": "2026-11-30T00:00:00.000Z",
            "open": 182500,
            "high": 191700,
            "low": 181200,
            "close": 191700
          },
          {
            "date": "2026-12-01T00:00:00.000Z",
            "open": 194100,
            "high": 198700,
            "low": 189200,
            "close": 193200
          },
          {
            "date": "2026-12-02T00:00:00.000Z",
            "open": 197300,
            "high": 202500,
            "low": 193100,
            "close": 195500
          },
          {
            "date": "2026-12-03T00:00:00.000Z",
            "open": 195500,
            "high": 202000,
            "low": 194500,
            "close": 201000
          },
          {
            "date": "2026-12-04T00:00:00.000Z",
            "open": 207500,
            "high": 210500,
            "low": 188400,
            "close": 188800
          },
          {
            "date": "2026-12-07T00:00:00.000Z",
            "open": 193000,
            "high": 193700,
            "low": 183100,
            "close": 185500
          },
          {
            "date": "2026-12-08T00:00:00.000Z",
            "open": 180500,
            "high": 187000,
            "low": 180300,
            "close": 187000
          },
          {
            "date": "2026-12-09T00:00:00.000Z",
            "open": 182800,
            "high": 184200,
            "low": 181200,
            "close": 182400
          },
          {
            "date": "2026-12-10T00:00:00.000Z",
            "open": 190000,
            "high": 191700,
            "low": 184100,
            "close": 186900
          },
          {
            "date": "2026-12-11T00:00:00.000Z",
            "open": 178300,
            "high": 179300,
            "low": 175900,
            "close": 175900
          },
          {
            "date": "2026-12-14T00:00:00.000Z",
            "open": 179700,
            "high": 180300,
            "low": 174800,
            "close": 175500
          },
          {
            "date": "2026-12-15T00:00:00.000Z",
            "open": 174500,
            "high": 176400,
            "low": 169400,
            "close": 171700
          },
          {
            "date": "2026-12-16T00:00:00.000Z",
            "open": 167500,
            "high": 175100,
            "low": 166700,
            "close": 174000
          },
          {
            "date": "2026-12-17T00:00:00.000Z",
            "open": 180700,
            "high": 181000,
            "low": 176200,
            "close": 179000
          },
          {
            "date": "2026-12-18T00:00:00.000Z",
            "open": 179000,
            "high": 180900,
            "low": 175900,
            "close": 178100
          }
        ]
      },
      {
        "symbol": "000660.KS",
        "name": "SK하이닉스",
        "market": "KR",
        "price": 1225000,
        "currency": "KRW",
        "changePct": 7.080419580419581,
        "previousClose": 1144000,
        "marketTime": "2026-12-18T06:30:29.000Z",
        "closes": [
          1144000,
          1183000,
          1113000,
          1085000,
          1158000,
          1030000,
          1053000,
          1110000,
          1237000,
          1260000,
          1291000,
          1337000,
          1253000,
          1234000,
          1270000,
          1229000,
          1268000,
          1165000,
          1191000,
          1155000,
          1176000,
          1224000,
          1225000
        ],
        "candles": [
          {
            "date": "2026-11-18T00:00:00.000Z",
            "open": 1154000,
            "high": 1173000,
            "low": 1108000,
            "close": 1144000
          },
          {
            "date": "2026-11-19T00:00:00.000Z",
            "open": 1154000,
            "high": 1186000,
            "low": 1115000,
            "close": 1183000
          },
          {
            "date": "2026-11-20T00:00:00.000Z",
            "open": 1117000,
            "high": 1124000,
            "low": 1096000,
            "close": 1113000
          },
          {
            "date": "2026-11-23T00:00:00.000Z",
            "open": 1079000,
            "high": 1099000,
            "low": 1044000,
            "close": 1085000
          },
          {
            "date": "2026-11-24T00:00:00.000Z",
            "open": 1212000,
            "high": 1212000,
            "low": 1158000,
            "close": 1158000
          },
          {
            "date": "2026-11-25T00:00:00.000Z",
            "open": 1094000,
            "high": 1097000,
            "low": 1027000,
            "close": 1030000
          },
          {
            "date": "2026-11-26T00:00:00.000Z",
            "open": 1053000,
            "high": 1098000,
            "low": 1041000,
            "close": 1053000
          },
          {
            "date": "2026-11-27T00:00:00.000Z",
            "open": 1040000,
            "high": 1110000,
            "low": 1022000,
            "close": 1110000
          },
          {
            "date": "2026-11-30T00:00:00.000Z",
            "open": 1165000,
            "high": 1237000,
            "low": 1153000,
            "close": 1237000
          },
          {
            "date": "2026-12-01T00:00:00.000Z",
            "open": 1275000,
            "high": 1329000,
            "low": 1236000,
            "close": 1260000
          },
          {
            "date": "2026-12-02T00:00:00.000Z",
            "open": 1304000,
            "high": 1332000,
            "low": 1275000,
            "close": 1291000
          },
          {
            "date": "2026-12-03T00:00:00.000Z",
            "open": 1286000,
            "high": 1364000,
            "low": 1279000,
            "close": 1337000
          },
          {
            "date": "2026-12-04T00:00:00.000Z",
            "open": 1387000,
            "high": 1431000,
            "low": 1245000,
            "close": 1253000
          },
          {
            "date": "2026-12-07T00:00:00.000Z",
            "open": 1280000,
            "high": 1285000,
            "low": 1207000,
            "close": 1234000
          },
          {
            "date": "2026-12-08T00:00:00.000Z",
            "open": 1190000,
            "high": 1270000,
            "low": 1185000,
            "close": 1270000
          },
          {
            "date": "2026-12-09T00:00:00.000Z",
            "open": 1238000,
            "high": 1255000,
            "low": 1226000,
            "close": 1229000
          },
          {
            "date": "2026-12-10T00:00:00.000Z",
            "open": 1298000,
            "high": 1312000,
            "low": 1250000,
            "close": 1268000
          },
          {
            "date": "2026-12-11T00:00:00.000Z",
            "open": 1189000,
            "high": 1198000,
            "low": 1163000,
            "close": 1165000
          },
          {
            "date": "2026-12-14T00:00:00.000Z",
            "open": 1202000,
            "high": 1223000,
            "low": 1185000,
            "close": 1191000
          },
          {
            "date": "2026-12-15T00:00:00.000Z",
            "open": 1181000,
            "high": 1187000,
            "low": 1115000,
            "close": 1155000
          },
          {
            "date": "2026-12-16T00:00:00.000Z",
            "open": 1110000,
            "high": 1199000,
            "low": 1101000,
            "close": 1176000
          },
          {
            "date": "2026-12-17T00:00:00.000Z",
            "open": 1240000,
            "high": 1244000,
            "low": 1208000,
            "close": 1224000
          },
          {
            "date": "2026-12-18T00:00:00.000Z",
            "open": 1229000,
            "high": 1267000,
            "low": 1194000,
            "close": 1225000
          }
        ]
      }
    ],
    "indices": [
      {
        "symbol": "^IXIC",
        "name": "Nasdaq Composite",
        "price": 24888.18,
        "currency": "USD",
        "changePct": 1.875981380178696,
        "previousClose": 24429.88,
        "marketTime": "2026-12-18T22:15:59.000Z",
        "closes": [
          23879.19921875,
          22617.73046875,
          24089.560546875,
          23733.5390625,
          23585.80078125,
          24129.5,
          24479.2109375,
          24800.05078125,
          24689.009765625,
          24773.01953125,
          24186.779296875,
          23826.0390625,
          24026.109375,
          24063.380859375,
          23334.33984375,
          23587.9609375,
          23308.75,
          23106.4296875,
          23448.5,
          24420.1796875,
          24888.1796875
        ],
        "candles": [
          {
            "date": "2026-11-19T14:30:00.000Z",
            "open": 24809.05078125,
            "high": 24939.619140625,
            "low": 23870.69921875,
            "close": 23879.19921875
          },
          {
            "date": "2026-11-20T14:30:00.000Z",
            "open": 23592.669921875,
            "high": 23837.759765625,
            "low": 22513.009765625,
            "close": 22617.73046875
          },
          {
            "date": "2026-11-23T14:30:00.000Z",
            "open": 24269.75,
            "high": 24353.650390625,
            "low": 23794.9609375,
            "close": 24089.560546875
          },
          {
            "date": "2026-11-24T14:30:00.000Z",
            "open": 23745.859375,
            "high": 23884.740234375,
            "low": 23455.83984375,
            "close": 23733.5390625
          },
          {
            "date": "2026-11-25T14:30:00.000Z",
            "open": 22948.48046875,
            "high": 23627.44921875,
            "low": 22632.400390625,
            "close": 23585.80078125
          },
          {
            "date": "2026-11-27T14:30:00.000Z",
            "open": 23958.4609375,
            "high": 24149.08984375,
            "low": 23690.599609375,
            "close": 24129.5
          },
          {
            "date": "2026-11-30T14:30:00.000Z",
            "open": 24263.16015625,
            "high": 24573.58984375,
            "low": 24238.25,
            "close": 24479.2109375
          },
          {
            "date": "2026-12-01T14:30:00.000Z",
            "open": 24566.439453125,
            "high": 24841.779296875,
            "low": 24491.310546875,
            "close": 24800.05078125
          },
          {
            "date": "2026-12-02T14:30:00.000Z",
            "open": 24681.470703125,
            "high": 24782.669921875,
            "low": 24551.6796875,
            "close": 24689.009765625
          },
          {
            "date": "2026-12-03T14:30:00.000Z",
            "open": 24566.869140625,
            "high": 24865.4296875,
            "low": 24506.609375,
            "close": 24773.01953125
          },
          {
            "date": "2026-12-04T14:30:00.000Z",
            "open": 24379.66015625,
            "high": 24531.220703125,
            "low": 24063.130859375,
            "close": 24186.779296875
          },
          {
            "date": "2026-12-07T14:30:00.000Z",
            "open": 23920.16015625,
            "high": 23971.640625,
            "low": 23720.2890625,
            "close": 23826.0390625
          },
          {
            "date": "2026-12-08T14:30:00.000Z",
            "open": 23899.26953125,
            "high": 24086.849609375,
            "low": 23804.599609375,
            "close": 24026.109375
          },
          {
            "date": "2026-12-09T14:30:00.000Z",
            "open": 23920.439453125,
            "high": 24159.4296875,
            "low": 23674.98046875,
            "close": 24063.380859375
          },
          {
            "date": "2026-12-10T14:30:00.000Z",
            "open": 23872.01953125,
            "high": 24194.919921875,
            "low": 23303.2890625,
            "close": 23334.33984375
          },
          {
            "date": "2026-12-11T14:30:00.000Z",
            "open": 23358.509765625,
            "high": 23717.380859375,
            "low": 23278.0703125,
            "close": 23587.9609375
          },
          {
            "date": "2026-12-14T14:30:00.000Z",
            "open": 23623.19921875,
            "high": 23914.220703125,
            "low": 23305.5,
            "close": 23308.75
          },
          {
            "date": "2026-12-15T14:30:00.000Z",
            "open": 23525.23046875,
            "high": 23543.51953125,
            "low": 23104.19921875,
            "close": 23106.4296875
          },
          {
            "date": "2026-12-16T14:30:00.000Z",
            "open": 23349.529296875,
            "high": 23543.51953125,
            "low": 23045.119140625,
            "close": 23448.5
          },
          {
            "date": "2026-12-17T14:30:00.000Z",
            "open": 23881.119140625,
            "high": 24424.7109375,
            "low": 23860.509765625,
            "close": 24420.1796875
          },
          {
            "date": "2026-12-18T14:30:00.000Z",
            "open": 24399.76953125,
            "high": 24897.029296875,
            "low": 24312.740234375,
            "close": 24888.1796875
          }
        ]
      },
      {
        "symbol": "^SOX",
        "name": "PHLX Semiconductor",
        "price": 10194.412,
        "currency": "USD",
        "changePct": 5.610931543179192,
        "previousClose": 9652.8,
        "marketTime": "2026-12-18T22:15:59.000Z",
        "closes": [
          9419.7197265625,
          8408.58984375,
          9588.0498046875,
          8832.5,
          8774.8603515625,
          9186.7099609375,
          9438.7099609375,
          9883.1904296875,
          9626.7998046875,
          10002.2900390625,
          9362.48046875,
          8991.849609375,
          8933.8203125,
          9228.1396484375,
          8794.9501953125,
          9167.83984375,
          8886.080078125,
          8840.1904296875,
          9369.9296875,
          10180.0302734375,
          10194.41015625
        ],
        "candles": [
          {
            "date": "2026-11-19T14:30:00.000Z",
            "open": 9938.330078125,
            "high": 10109.8798828125,
            "low": 9412.1904296875,
            "close": 9419.7197265625
          },
          {
            "date": "2026-11-20T14:30:00.000Z",
            "open": 9160.7998046875,
            "high": 9204.419921875,
            "low": 8342.2099609375,
            "close": 8408.58984375
          },
          {
            "date": "2026-11-23T14:30:00.000Z",
            "open": 9596.2802734375,
            "high": 9728.1201171875,
            "low": 9374.830078125,
            "close": 9588.0498046875
          },
          {
            "date": "2026-11-24T14:30:00.000Z",
            "open": 9161.76953125,
            "high": 9197.5498046875,
            "low": 8657.7802734375,
            "close": 8832.5
          },
          {
            "date": "2026-11-25T14:30:00.000Z",
            "open": 8302.9296875,
            "high": 8781.009765625,
            "low": 8129.240234375,
            "close": 8774.8603515625
          },
          {
            "date": "2026-11-27T14:30:00.000Z",
            "open": 9036.2900390625,
            "high": 9213.6396484375,
            "low": 8789.3095703125,
            "close": 9186.7099609375
          },
          {
            "date": "2026-11-30T14:30:00.000Z",
            "open": 9346.0400390625,
            "high": 9569.3603515625,
            "low": 9321.9404296875,
            "close": 9438.7099609375
          },
          {
            "date": "2026-12-01T14:30:00.000Z",
            "open": 9659.240234375,
            "high": 9944.400390625,
            "low": 9545.1201171875,
            "close": 9883.1904296875
          },
          {
            "date": "2026-12-02T14:30:00.000Z",
            "open": 9694.2001953125,
            "high": 9786.009765625,
            "low": 9498.8896484375,
            "close": 9626.7998046875
          },
          {
            "date": "2026-12-03T14:30:00.000Z",
            "open": 9708.2900390625,
            "high": 10093.4404296875,
            "low": 9669.740234375,
            "close": 10002.2900390625
          },
          {
            "date": "2026-12-04T14:30:00.000Z",
            "open": 9478.1904296875,
            "high": 9539.6396484375,
            "low": 9278.7802734375,
            "close": 9362.48046875
          },
          {
            "date": "2026-12-07T14:30:00.000Z",
            "open": 8999.16015625,
            "high": 9056.9296875,
            "low": 8835.48046875,
            "close": 8991.849609375
          },
          {
            "date": "2026-12-08T14:30:00.000Z",
            "open": 9081.830078125,
            "high": 9121.3203125,
            "low": 8851.349609375,
            "close": 8933.8203125
          },
          {
            "date": "2026-12-09T14:30:00.000Z",
            "open": 8893.7099609375,
            "high": 9232.009765625,
            "low": 8869.7802734375,
            "close": 9228.1396484375
          },
          {
            "date": "2026-12-10T14:30:00.000Z",
            "open": 9089.8701171875,
            "high": 9344.2802734375,
            "low": 8784.3798828125,
            "close": 8794.9501953125
          },
          {
            "date": "2026-12-11T14:30:00.000Z",
            "open": 8882.0400390625,
            "high": 9218.099609375,
            "low": 8822.3701171875,
            "close": 9167.83984375
          },
          {
            "date": "2026-12-14T14:30:00.000Z",
            "open": 9160.5595703125,
            "high": 9385.2802734375,
            "low": 8883.33984375,
            "close": 8886.080078125
          },
          {
            "date": "2026-12-15T14:30:00.000Z",
            "open": 8998.48046875,
            "high": 9122.509765625,
            "low": 8838.2998046875,
            "close": 8840.1904296875
          },
          {
            "date": "2026-12-16T14:30:00.000Z",
            "open": 9306.349609375,
            "high": 9461.0302734375,
            "low": 9061.2099609375,
            "close": 9369.9296875
          },
          {
            "date": "2026-12-17T14:30:00.000Z",
            "open": 9756.1904296875,
            "high": 10197.1201171875,
            "low": 9747.9296875,
            "close": 10180.0302734375
          },
          {
            "date": "2026-12-18T14:30:00.000Z",
            "open": 9993.8701171875,
            "high": 10210.6396484375,
            "low": 9844.5,
            "close": 10194.41015625
          }
        ]
      },
      {
        "symbol": "^GSPC",
        "name": "S&P 500",
        "price": 7301.33,
        "currency": "USD",
        "changePct": -0.30449380976373985,
        "previousClose": 7323.63,
        "marketTime": "2026-12-18T21:40:32.000Z",
        "closes": [
          7175.830078125,
          6910.39013671875,
          7237.169921875,
          7201.08984375,
          7182.77978515625,
          7297.490234375,
          7344.72998046875,
          7404.2001953125,
          7401.259765625,
          7405.97998046875,
          7297.06982421875,
          7222.5400390625,
          7257.080078125,
          7258.06982421875,
          7046.56982421875,
          7066.169921875,
          6984.580078125,
          6893.4599609375,
          6974.080078125,
          7196.60009765625,
          7301.330078125
        ],
        "candles": [
          {
            "date": "2026-11-19T14:30:00.000Z",
            "open": 7389.259765625,
            "high": 7415.64013671875,
            "low": 7173.6298828125,
            "close": 7175.830078125
          },
          {
            "date": "2026-11-20T14:30:00.000Z",
            "open": 7150.39013671875,
            "high": 7198.669921875,
            "low": 6882.66015625,
            "close": 6910.39013671875
          },
          {
            "date": "2026-11-23T14:30:00.000Z",
            "open": 7227.41015625,
            "high": 7295.60009765625,
            "low": 7152.66015625,
            "close": 7237.169921875
          },
          {
            "date": "2026-11-24T14:30:00.000Z",
            "open": 7172.330078125,
            "high": 7223.9501953125,
            "low": 7138.93017578125,
            "close": 7201.08984375
          },
          {
            "date": "2026-11-25T14:30:00.000Z",
            "open": 7060.330078125,
            "high": 7199.31005859375,
            "low": 6970.10986328125,
            "close": 7182.77978515625
          },
          {
            "date": "2026-11-27T14:30:00.000Z",
            "open": 7262.60986328125,
            "high": 7304.10009765625,
            "low": 7211.4599609375,
            "close": 7297.490234375
          },
          {
            "date": "2026-11-30T14:30:00.000Z",
            "open": 7328.27001953125,
            "high": 7372.7001953125,
            "low": 7304.93994140625,
            "close": 7344.72998046875
          },
          {
            "date": "2026-12-01T14:30:00.000Z",
            "open": 7368.47021484375,
            "high": 7417.35986328125,
            "low": 7350.22998046875,
            "close": 7404.2001953125
          },
          {
            "date": "2026-12-02T14:30:00.000Z",
            "open": 7390.68017578125,
            "high": 7427.35986328125,
            "low": 7381.75,
            "close": 7401.259765625
          },
          {
            "date": "2026-12-03T14:30:00.000Z",
            "open": 7356.759765625,
            "high": 7421.77978515625,
            "low": 7345.47021484375,
            "close": 7405.97998046875
          },
          {
            "date": "2026-12-04T14:30:00.000Z",
            "open": 7351.68994140625,
            "high": 7372.14013671875,
            "low": 7269.2001953125,
            "close": 7297.06982421875
          },
          {
            "date": "2026-12-07T14:30:00.000Z",
            "open": 7259.10009765625,
            "high": 7265.6298828125,
            "low": 7200.669921875,
            "close": 7222.5400390625
          },
          {
            "date": "2026-12-08T14:30:00.000Z",
            "open": 7235.2900390625,
            "high": 7270.10009765625,
            "low": 7204.89013671875,
            "close": 7257.080078125
          },
          {
            "date": "2026-12-09T14:30:00.000Z",
            "open": 7239.39013671875,
            "high": 7287.509765625,
            "low": 7157.31005859375,
            "close": 7258.06982421875
          },
          {
            "date": "2026-12-10T14:30:00.000Z",
            "open": 7206.080078125,
            "high": 7266.1298828125,
            "low": 7038.669921875,
            "close": 7046.56982421875
          },
          {
            "date": "2026-12-11T14:30:00.000Z",
            "open": 7035.72998046875,
            "high": 7124.740234375,
            "low": 7029.1298828125,
            "close": 7066.169921875
          },
          {
            "date": "2026-12-14T14:30:00.000Z",
            "open": 7081.4599609375,
            "high": 7126.60009765625,
            "low": 6983.68994140625,
            "close": 6984.580078125
          },
          {
            "date": "2026-12-15T14:30:00.000Z",
            "open": 7019.080078125,
            "high": 7025.14013671875,
            "low": 6893.31982421875,
            "close": 6893.4599609375
          },
          {
            "date": "2026-12-16T14:30:00.000Z",
            "open": 6929.509765625,
            "high": 6993.77001953125,
            "low": 6885.91015625,
            "close": 6974.080078125
          },
          {
            "date": "2026-12-17T14:30:00.000Z",
            "open": 7055.47021484375,
            "high": 7198.5,
            "low": 7055.47021484375,
            "close": 7196.60009765625
          },
          {
            "date": "2026-12-18T14:30:00.000Z",
            "open": 7199.259765625,
            "high": 7317.1298828125,
            "low": 7181.06005859375,
            "close": 7301.330078125
          }
        ]
      },
      {
        "symbol": "^KS11",
        "name": "KOSPI",
        "price": 5150.48,
        "currency": "KRW",
        "changePct": 1.6386972514721432,
        "previousClose": 5067.44,
        "marketTime": "2026-12-18T11:05:40.000Z",
        "closes": [
          5067.43994140625,
          5137.89013671875,
          4869.9599609375,
          4708.5400390625,
          5006.02978515625,
          4697.509765625,
          4711.2099609375,
          4915.68017578125,
          5221.169921875,
          5284.580078125,
          5348.85986328125,
          5518.27001953125,
          5241.5498046875,
          5223.93994140625,
          5328.41015625,
          5260.8798828125,
          5351.08984375,
          5064.31982421875,
          5131.240234375,
          5010.0400390625,
          5039.68994140625,
          5153.66015625,
          5150.47998046875
        ],
        "candles": [
          {
            "date": "2026-11-18T00:00:00.000Z",
            "open": 5098.81982421875,
            "high": 5133.14013671875,
            "low": 4943.169921875,
            "close": 5067.43994140625
          },
          {
            "date": "2026-11-19T00:00:00.000Z",
            "open": 5090.0400390625,
            "high": 5137.89013671875,
            "low": 4963.60986328125,
            "close": 5137.89013671875
          },
          {
            "date": "2026-11-20T00:00:00.000Z",
            "open": 4928.509765625,
            "high": 4971.31005859375,
            "low": 4831.68994140625,
            "close": 4869.9599609375
          },
          {
            "date": "2026-11-23T00:00:00.000Z",
            "open": 4734.89990234375,
            "high": 4759.8798828125,
            "low": 4586.7998046875,
            "close": 4708.5400390625
          },
          {
            "date": "2026-11-24T00:00:00.000Z",
            "open": 4880.16015625,
            "high": 5065.740234375,
            "low": 4880.16015625,
            "close": 5006.02978515625
          },
          {
            "date": "2026-11-25T00:00:00.000Z",
            "open": 4809,
            "high": 4823.35986328125,
            "low": 4672.5498046875,
            "close": 4697.509765625
          },
          {
            "date": "2026-11-26T00:00:00.000Z",
            "open": 4745.10009765625,
            "high": 4817.77001953125,
            "low": 4704.64990234375,
            "close": 4711.2099609375
          },
          {
            "date": "2026-11-27T00:00:00.000Z",
            "open": 4728.7998046875,
            "high": 4922.93994140625,
            "low": 4682.43017578125,
            "close": 4915.68017578125
          },
          {
            "date": "2026-11-30T00:00:00.000Z",
            "open": 5012.8701171875,
            "high": 5221.169921875,
            "low": 5012.8701171875,
            "close": 5221.169921875
          },
          {
            "date": "2026-12-01T00:00:00.000Z",
            "open": 5275.39990234375,
            "high": 5393.06005859375,
            "low": 5220.5498046875,
            "close": 5284.580078125
          },
          {
            "date": "2026-12-02T00:00:00.000Z",
            "open": 5383.169921875,
            "high": 5461.10009765625,
            "low": 5307.91015625,
            "close": 5348.85986328125
          },
          {
            "date": "2026-12-03T00:00:00.000Z",
            "open": 5355.5400390625,
            "high": 5548.02001953125,
            "low": 5351.81982421875,
            "close": 5518.27001953125
          },
          {
            "date": "2026-12-04T00:00:00.000Z",
            "open": 5619.509765625,
            "high": 5682.5498046875,
            "low": 5226.8701171875,
            "close": 5241.5498046875
          },
          {
            "date": "2026-12-07T00:00:00.000Z",
            "open": 5341.3798828125,
            "high": 5341.43994140625,
            "low": 5128.1201171875,
            "close": 5223.93994140625
          },
          {
            "date": "2026-12-08T00:00:00.000Z",
            "open": 5113.64013671875,
            "high": 5328.41015625,
            "low": 5105.97998046875,
            "close": 5328.41015625
          },
          {
            "date": "2026-12-09T00:00:00.000Z",
            "open": 5241.31005859375,
            "high": 5309.759765625,
            "low": 5227.81005859375,
            "close": 5260.8798828125
          },
          {
            "date": "2026-12-10T00:00:00.000Z",
            "open": 5424.22998046875,
            "high": 5445.97021484375,
            "low": 5292.490234375,
            "close": 5351.08984375
          },
          {
            "date": "2026-12-11T00:00:00.000Z",
            "open": 5139.759765625,
            "high": 5192.66015625,
            "low": 5064.080078125,
            "close": 5064.31982421875
          },
          {
            "date": "2026-12-14T00:00:00.000Z",
            "open": 5163.16015625,
            "high": 5192.72021484375,
            "low": 5115.6201171875,
            "close": 5131.240234375
          },
          {
            "date": "2026-12-15T00:00:00.000Z",
            "open": 5105.1201171875,
            "high": 5105.39990234375,
            "low": 4899.990234375,
            "close": 5010.0400390625
          },
          {
            "date": "2026-12-16T00:00:00.000Z",
            "open": 4883.31005859375,
            "high": 5079.6201171875,
            "low": 4862.1201171875,
            "close": 5039.68994140625
          },
          {
            "date": "2026-12-17T00:00:00.000Z",
            "open": 5192.2998046875,
            "high": 5192.2998046875,
            "low": 5103.240234375,
            "close": 5153.66015625
          },
          {
            "date": "2026-12-18T00:00:00.000Z",
            "open": 5145.56982421875,
            "high": 5236.43994140625,
            "low": 5113.759765625,
            "close": 5150.47998046875
          }
        ]
      },
      {
        "symbol": "^KQ11",
        "name": "KOSDAQ",
        "price": 746.92,
        "currency": "KRW",
        "changePct": 12.689911135921308,
        "previousClose": 662.81,
        "marketTime": "2026-12-18T11:05:40.000Z",
        "closes": [
          662.8099975585938,
          684.8099975585938,
          645.6799926757812,
          635.4500122070312,
          665.8800048828125,
          650.6400146484375,
          655.7100219726562,
          708.989990234375,
          736.5499877929688,
          731.719970703125,
          732.2000122070312,
          756.1300048828125,
          711.3900146484375,
          707.27001953125,
          729.530029296875,
          724.6300048828125,
          733.780029296875,
          707.8800048828125,
          734.1699829101562,
          740.52001953125,
          732.52001953125,
          743.4600219726562,
          746.9199829101562
        ],
        "candles": [
          {
            "date": "2026-11-18T00:00:00.000Z",
            "open": 664.9299926757812,
            "high": 674.2999877929688,
            "low": 646.3099975585938,
            "close": 662.8099975585938
          },
          {
            "date": "2026-11-19T00:00:00.000Z",
            "open": 668.3099975585938,
            "high": 684.8099975585938,
            "low": 650.3900146484375,
            "close": 684.8099975585938
          },
          {
            "date": "2026-11-20T00:00:00.000Z",
            "open": 660.97998046875,
            "high": 665.1500244140625,
            "low": 642.1300048828125,
            "close": 645.6799926757812
          },
          {
            "date": "2026-11-23T00:00:00.000Z",
            "open": 634.9299926757812,
            "high": 645.9299926757812,
            "low": 618.739990234375,
            "close": 635.4500122070312
          },
          {
            "date": "2026-11-24T00:00:00.000Z",
            "open": 654.3099975585938,
            "high": 670.9500122070312,
            "low": 652.2100219726562,
            "close": 665.8800048828125
          },
          {
            "date": "2026-11-25T00:00:00.000Z",
            "open": 654.2100219726562,
            "high": 658.6699829101562,
            "low": 641.0800170898438,
            "close": 650.6400146484375
          },
          {
            "date": "2026-11-26T00:00:00.000Z",
            "open": 658.4600219726562,
            "high": 673.5700073242188,
            "low": 654.7999877929688,
            "close": 655.7100219726562
          },
          {
            "date": "2026-11-27T00:00:00.000Z",
            "open": 664.52001953125,
            "high": 710.9000244140625,
            "low": 664.52001953125,
            "close": 708.989990234375
          },
          {
            "date": "2026-11-30T00:00:00.000Z",
            "open": 721.9000244140625,
            "high": 736.5499877929688,
            "low": 716.02001953125,
            "close": 736.5499877929688
          },
          {
            "date": "2026-12-01T00:00:00.000Z",
            "open": 736.1199951171875,
            "high": 747.5499877929688,
            "low": 730.9099731445312,
            "close": 731.719970703125
          },
          {
            "date": "2026-12-02T00:00:00.000Z",
            "open": 740.5599975585938,
            "high": 749.8400268554688,
            "low": 729.75,
            "close": 732.2000122070312
          },
          {
            "date": "2026-12-03T00:00:00.000Z",
            "open": 735.0700073242188,
            "high": 756.1900024414062,
            "low": 734.280029296875,
            "close": 756.1300048828125
          },
          {
            "date": "2026-12-04T00:00:00.000Z",
            "open": 758.77001953125,
            "high": 759.6799926757812,
            "low": 708.469970703125,
            "close": 711.3900146484375
          },
          {
            "date": "2026-12-07T00:00:00.000Z",
            "open": 723.3800048828125,
            "high": 728.7100219726562,
            "low": 699.5700073242188,
            "close": 707.27001953125
          },
          {
            "date": "2026-12-08T00:00:00.000Z",
            "open": 695.8400268554688,
            "high": 729.5499877929688,
            "low": 690.219970703125,
            "close": 729.530029296875
          },
          {
            "date": "2026-12-09T00:00:00.000Z",
            "open": 721.780029296875,
            "high": 735.4000244140625,
            "low": 715.510009765625,
            "close": 724.6300048828125
          },
          {
            "date": "2026-12-10T00:00:00.000Z",
            "open": 740.9000244140625,
            "high": 746.4299926757812,
            "low": 721.3599853515625,
            "close": 733.780029296875
          },
          {
            "date": "2026-12-11T00:00:00.000Z",
            "open": 709.219970703125,
            "high": 721.0800170898438,
            "low": 702.5900268554688,
            "close": 707.8800048828125
          },
          {
            "date": "2026-12-14T00:00:00.000Z",
            "open": 722.2999877929688,
            "high": 736.8699951171875,
            "low": 720.8699951171875,
            "close": 734.1699829101562
          },
          {
            "date": "2026-12-15T00:00:00.000Z",
            "open": 735.3800048828125,
            "high": 740.6599731445312,
            "low": 715.97998046875,
            "close": 740.52001953125
          },
          {
            "date": "2026-12-16T00:00:00.000Z",
            "open": 731.760009765625,
            "high": 736.8699951171875,
            "low": 723.6500244140625,
            "close": 732.52001953125
          },
          {
            "date": "2026-12-17T00:00:00.000Z",
            "open": 741.9099731445312,
            "high": 745.2100219726562,
            "low": 735.239990234375,
            "close": 743.4600219726562
          },
          {
            "date": "2026-12-18T00:00:00.000Z",
            "open": 747.5599975585938,
            "high": 756.8900146484375,
            "low": 742.030029296875,
            "close": 746.9199829101562
          }
        ]
      }
    ],
    "generatedAt": "2026-12-20T05:30:29.655Z"
  },
  "briefing": {
    "date": "2026년 12월 20일 일요일",
    "summary": [
      "오늘의 최상위 이슈: Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents",
      "강한 기술·시장 신호: NPU 0, AI인프라 0, 데이터센터 0, 온디바이스AI 0, 추론 0",
      "주요 기업 신호: 리벨리온 0, 퓨리오사AI 0, 하이퍼엑셀 0, 딥엑스 0, 모빌린트 0"
    ],
    "leadArticles": [
      {
        "title": "Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents",
        "link": "https://blogs.nvidia.com/blog/developers-simulation-frontier-ai-agents/",
        "publishedAt": "Thu, 17 Dec 2026 17:00:35 +0000",
        "summary": "Turning a simulation idea into a working application means assembling assets, connecting physics and rendering, and checking that the scene behaves as intended. Developers are combining frontier AI models with NVIDIA Omniverse libraries to help carry out that work — building applications for exploring scenarios, investigating failures and improving designs. Developers direct AI agents through [&#8230;]",
        "outlet": "NVIDIA Blog",
        "outletUrl": "https://blogs.nvidia.com",
        "source": "NVIDIA 공식 기술발표",
        "sourceIds": [
          "nvidia-official-blog"
        ],
        "sourceLang": "en",
        "region": "global",
        "companyHits": [
          "NVIDIA"
        ],
        "taxonomyHits": [
          "AI에이전트",
          "NVIDIA"
        ],
        "issueCategory": "AI에이전트",
        "score": 21,
        "fullText": "Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents See how developers are combining AI agents with NVIDIA Omniverse libraries to build simulation applications, test physical behavior and guide improvements. December 17, 2026 by NVIDIA Writers 0 Comments Share Share This Article X Facebook LinkedIn Copy link Link copied! Your browser doesn't support HTML5 video. Here is a link to the video instead. Turning a simulation idea into a working application means assembling assets, connecting physics and rendering, and checking that the scene behaves as intended. Developers are combining frontier AI models with NVIDIA Omniverse libraries to help carry out that work — building applications for exploring scenarios, investigating failures and improving designs. Developers direct AI agents through natural-language instructions, review results and guide changes. Omniverse libraries provide GPU-accelerated physics, rendering and sensor simulation capabilities. Explore the projects below to see frontier AI models such as GPT-6 Astra at work, and check back for new examples from NVIDIA teams and developers across the ecosystem. &nbsp; Bring a Microduck Choir to Life in Simulation 🔗 https://blogs.nvidia.com/wp-content/uploads/2026/12/Microduck_Choir_Omniverse.mp4 &nbsp; Getting a robot choir to sing and move in sync means coordinating sound and motion. High school developer Connor Secrist turned that challenge into a holiday project: four simulated Microducks singing Christmas carols on a snowy stage. Secrist asked Claude Code, using Claude Opus 5.5, to build a browser-based Microduck synthesizer and have the robots sing “Silent Night.” He then directed the agent to build a custom extension for NVIDIA Isaac Sim and a browser-based studio for coordinating the choir’s sound and motion. Pollen Robotics’ Microduck model and control software provided the foundation for the simulated robots. The studio let him arrange songs and time the robots’ head and beak movements to the music. Early renders revealed a timing problem: The ducks’ beaks and heads drifted out of sync with the music because rendering ran slower than the song played. To fix the issue, Secrist recorded the song’s audio and the robots’ motion commands together as a single take. Within Isaac Sim, the NVIDIA Omniverse Kit timeline kept the motion commands aligned with the song as each frame rendered. To verify that the beak movements matched the words, Secrist checked short rendered sequences at specific times in the song. Isaac Sim provided physics simulation and RTX rendering, while the browser studio let Secrist adjust cameras, snowfall and lighting. Next steps include improving balance and testing a physical Microduck. Secrist estimates he spent about two days on the original singing demo and another three on the Isaac Sim version and video. He ran Isaac Sim on his PC with an NVIDIA GeForce RTX 3090 GPU and used his Claude subscription. Watch Secrist’s project walkthrough, then explore his open source demo to create a Microduck choir. &nbsp; Turn a Holiday Image Into 300,000 Simulated Dominoes 🔗 https://blogs.nvidia.com/wp-content/uploads/2026/12/Simulated_Dominoes_Omniverse.mp4 &nbsp; A field of falling dominoes gives developers a way to test how well a simulation handles thousands of interacting objects. After seeing a GPU-powered simulation with more than 2 million dominoes, developer Chungmin Liu used a holiday image to see how far he could scale his own NVIDIA Isaac Sim extension, which previously handled roughly 2,000 dominoes. Using Claude Haiku 5.5 through GitHub Copilot in Visual Studio Code, Liu directed the agent through small tasks and measurable milestones. He reviewed each change and required benchmark results before accepting performance claims. The investigation identified a bottleneck: Updating each domino’s movement separately slowed the simulation. Liu switched to OpenUSD’s PointInstancer, which lets the scene update the dominoes’ positions together while each domino still responds to physics independently. The agent wrote code and ran automated tests without opening the graphical interface. Liu then checked runs of up to 100,000 dominoes for physics errors, fallen-domino counts and overlapping objects. Next, he inspected the larger scenes visually and guided further layout changes. In one of the larger scenes, some dominoes remained standing, leaving Liu with a new problem to investigate: where the chain reaction stopped and why. The project shows how AI-assisted development can help tackle a simulation bottleneck, with benchmarks and visual checks guiding the work. Liu said the improvements used roughly $40 in GitHub Copilot AI credits. Explore Liu’s community project repository to turn an image into a domino scene and test it in Isaac Sim. &nbsp; Shake Up a Snow Globe in Simulation 🔗 https://blogs.nvidia.com/wp-content/uploads/2026/12/Snow_Globe_Simulation_Omniverse.mp4 &nbsp; Falling snow brings a winte",
        "fullSummary": "Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents See how developers are combining AI agents with NVIDIA Omniverse libraries to build simulation applications, test physical behavior and guide improvements. December 17, 2026 by NVIDIA Writers 0 Comments Share Share This Article X Facebook LinkedIn Copy link Link copied! Your browser doesn't support HTML5 video. Here is a link to the video instead.",
        "summarySource": "article"
      }
    ],
    "signals": {
      "technologies": [
        [
          "NPU",
          0
        ],
        [
          "AI인프라",
          0
        ],
        [
          "데이터센터",
          0
        ],
        [
          "온디바이스AI",
          0
        ],
        [
          "추론",
          0
        ],
        [
          "AI에이전트",
          1
        ],
        [
          "파운드리·패키징",
          0
        ]
      ],
      "companies": [
        [
          "리벨리온",
          0
        ],
        [
          "퓨리오사AI",
          0
        ],
        [
          "하이퍼엑셀",
          0
        ],
        [
          "딥엑스",
          0
        ],
        [
          "모빌린트",
          0
        ],
        [
          "NVIDIA",
          1
        ]
      ]
    },
    "policyIdeas": [
      {
        "title": "투자위축 대응형 구매확약·스케일업 보증",
        "trigger": "시장 변동성",
        "budgetItem": "비R&D 금융·판로 사업으로 구매확약, 보증, 레퍼런스 확보를 묶어 민간 투자 공백을 완화",
        "why": "AI·반도체 주가 변동성이 커지면 비상장 팹리스의 투자 유치와 고객 PoC가 동시에 지연될 수 있습니다.",
        "kpi": "구매확약 금액, 보증 연계 금액, 후속 투자 유치, 고용 유지",
        "priority": "상"
      },
      {
        "title": "국산 NPU 수요연계 실증·구매전환 바우처",
        "trigger": "실증·조달",
        "budgetItem": "비R&D 성격으로 수요기관의 PoC 비용, 클라우드 전환비, 성능검증, 초기 구매비를 패키지로 지원",
        "why": "국내 NPU 기업은 기술개발 이후 레퍼런스, 구매사례, 운영검증이 부족해 매출 전환이 지연됩니다.",
        "kpi": "유료 전환 PoC 수, 구매계약 금액, 국산 NPU 사용 시간, 고객 재구매율",
        "priority": "상"
      },
      {
        "title": "AI 서비스 기업·NPU 기업 매칭형 마켓플레이스",
        "trigger": "AI시장",
        "budgetItem": "AI 서비스·SaaS·SI 기업이 국산 NPU에서 모델을 시험하고 견적을 비교할 수 있는 중개 플랫폼 운영",
        "why": "비R&D 사업은 기술 자체보다 수요 발굴과 거래비용 절감이 중요합니다. 시장 접점을 만들면 기업 간 매칭 속도가 올라갑니다.",
        "kpi": "등록 수요기업 수, 매칭 건수, PoC 전환율, 상용 계약 전환율",
        "priority": "상"
      },
      {
        "title": "국산 AI컴퓨팅 성능·전력 검증 인증제",
        "trigger": "AI인프라",
        "budgetItem": "민간 시험기관과 연계해 추론 성능, 전력효율, 호환성, 보안성을 검증하고 인증마크를 부여",
        "why": "구매자는 칩 홍보자료보다 제3자 검증 데이터를 요구합니다. 인증 체계는 조달·금융·해외진출의 공통 근거가 됩니다.",
        "kpi": "인증 제품 수, 공개 벤치마크 수, 조달 등록 건수, 인증 기반 계약 금액",
        "priority": "상"
      },
      {
        "title": "K-엔비디아 기업 공동 데모룸·상설 쇼케이스",
        "trigger": "판로·홍보",
        "budgetItem": "5개 NPU 기업의 제품을 공공·민간 수요자가 직접 비교 체험할 수 있는 상설 데모룸과 온라인 쇼케이스 운영",
        "why": "비R&D 사업은 수요자가 실제 성능과 적용 시나리오를 이해하도록 만드는 접점이 중요합니다.",
        "kpi": "방문 수요기관 수, 데모 신청 건수, 후속 상담 건수, PoC 전환율",
        "priority": "상"
      },
      {
        "title": "국산 NPU 도입 컨설팅·전환 설계 지원단",
        "trigger": "수요 전환",
        "budgetItem": "수요기업의 기존 GPU 워크로드를 진단하고 국산 NPU 적용 가능성, 비용, 전력, 전환 일정을 설계해주는 컨설팅 지원",
        "why": "수요기업은 국산 NPU를 쓰고 싶어도 모델 변환, 운영비 비교, 리스크 판단을 자체적으로 하기 어렵습니다.",
        "kpi": "전환진단 보고서 수, 전환 가능 워크로드 수, 실제 PoC 착수율, 예상 비용 절감액",
        "priority": "상"
      },
      {
        "title": "AI반도체 현장전문인력 전환 교육",
        "trigger": "인력·운영",
        "budgetItem": "AI 서비스 개발자, MLOps 담당자, 공공 정보화 담당자를 대상으로 NPU 모델 최적화·운영 교육 제공",
        "why": "칩 도입은 하드웨어 구매만으로 끝나지 않고 운영인력이 있어야 반복 사용과 확산이 가능합니다.",
        "kpi": "교육 수료자 수, 기업별 적용 프로젝트 수, 모델 변환 성공률, 교육 후 PoC 착수율",
        "priority": "상"
      },
      {
        "title": "온디바이스 AI 실증처 발굴 프로그램",
        "trigger": "온디바이스AI",
        "budgetItem": "제조, 보안, 모빌리티, 의료기기 분야에서 국산 NPU 모듈을 적용할 수요처를 발굴하고 실증 운영비 지원",
        "why": "데이터 외부 전송이 어렵거나 저전력이 중요한 분야는 국산 NPU가 차별화될 수 있는 초기 시장입니다.",
        "kpi": "실증처 수, 제품 탑재 건수, 지연시간 개선, 전력 절감률",
        "priority": "상"
      },
      {
        "title": "국산 NPU 기반 AI 데이터센터 전력절감 실증",
        "trigger": "데이터센터",
        "budgetItem": "공공·민간 데이터센터 일부 워크로드를 국산 NPU로 이전해 전력, 냉각, 비용 절감 효과를 검증",
        "why": "AI 인프라 비용과 전력 문제가 커질수록 GPU 대체·보완재로서 국산 NPU의 정책 명분이 커집니다.",
        "kpi": "전력 절감률, 랙당 처리량, 운영비 절감액, 전환 대상 워크로드 수",
        "priority": "상"
      },
      {
        "title": "공공 AI서비스 국산 NPU 우선 실증 트랙",
        "trigger": "공공 실증",
        "budgetItem": "민원, 문서요약, 보안관제, 제조안전 등 공공 AI서비스에 국산 NPU 적용 가능성을 평가하는 운영비 지원",
        "why": "공공 부문은 초기 레퍼런스 시장을 열 수 있습니다. 단순 R&D 과제가 아니라 운영 워크로드 확보에 초점을 둬야 합니다.",
        "kpi": "공공 워크로드 수, 서비스 가동률, 비용 절감률, GPU 대비 전력 절감률",
        "priority": "중"
      }
    ],
    "review": {
      "headline": "AI 인프라 투자, 추론비용·전력효율, NPU 소프트웨어 생태계 신호를 중심으로, 신규 예산은 기술개발보다 수요 검증·운영 데이터·조달 전환을 강화하는 방향이 적절합니다.",
      "metrics": [
        [
          "AI시장",
          0
        ],
        [
          "NPU",
          0
        ],
        [
          "정책",
          0
        ],
        [
          "국내 기사",
          0
        ],
        [
          "해외 기사",
          1
        ]
      ],
      "sections": [
        {
          "title": "정책수립 시사점",
          "body": "AI 인프라 투자와 추론비용 신호가 함께 강하면 신규 예산의 초점은 칩 개발보다 실제 데이터센터에서 비용·전력 절감 효과를 입증하는 쪽으로 이동해야 합니다.",
          "bullets": [
            "AI에이전트는 예산기획의 핵심 기술축으로 유지",
            "시장 기사는 수요·투자 근거, 정책 기사는 집행근거와 제도개선 근거로 분리 활용",
            "기업별 보조보다 공동 검증·공동 조달·공동 수요처 발굴 체계가 정책효과 측정에 유리"
          ]
        },
        {
          "title": "시장·기술동향 판단",
          "body": "GPU 증설 경쟁이 이어지더라도 서비스 운영 단계에서는 전력비, 냉각비, 랙당 처리량이 더 중요한 구매 기준이 됩니다. 국산 NPU는 이 기준에서 보완재 가능성을 보여줘야 합니다.",
          "bullets": [
            "전력계측 기반 실증 데이터를 확보해야 구매 설득 가능",
            "학습보다 반복 추론 워크로드를 우선 공략",
            "공공 IDC와 민간 IDC를 나눠 적용 가능성을 비교"
          ]
        },
        {
          "title": "정부정책 방향",
          "body": "시장 여건이 크게 위축되지 않은 구간에서는 공공 실증과 민간 수요처 매칭을 동시에 추진해 초기 매출 레퍼런스를 만드는 방식이 적합합니다.",
          "bullets": [
            "실증과 구매전환을 분리하지 말고 한 사업 안에서 단계형으로 설계",
            "공공 AI서비스, 보안·금융, 데이터센터, 온디바이스 산업현장처럼 수요가 명확한 분야부터 선별",
            "성과지표는 과제 수가 아니라 사용시간, 전력절감률, 유료전환율, 구매계약액으로 설정"
          ]
        },
        {
          "title": "예산기획 체크포인트",
          "body": "우선 검토할 정책 아이템은 \"국산 AI컴퓨팅 성능·전력 검증 인증제\"입니다. 사업 산출물은 발표자료가 아니라 GPU 대비 운영비·전력·처리량 비교표가 되어야 합니다.",
          "bullets": [
            "공공·민간 IDC 실증 컨소시엄 구성",
            "워크로드 이전 비용과 계측 장비 비용 지원",
            "전력절감률, 랙당 처리량, 월간 사용시간을 KPI로 설정"
          ]
        }
      ]
    }
  },
  "sources": [
    {
      "label": "AI 시장 전체",
      "url": "https://news.google.com/rss/search?q=(%22AI%20market%22%20OR%20%22generative%20AI%22%20OR%20%22AI%20adoption%22%20OR%20%22AI%20revenue%22%20OR%20%22AI%20spending%22%20OR%20%22AI%20investment%22%20OR%20%22AI%20demand%22)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
    },
    {
      "label": "AI 시장·비즈니스",
      "url": "https://news.google.com/rss/search?q=(%22AI%20startup%22%20OR%20%22AI%20SaaS%22%20OR%20%22enterprise%20AI%22%20OR%20%22AI%20app%22%20OR%20%22AI%20search%22%20OR%20%22AI%20model%20revenue%22%20OR%20%22AI%20subscription%22)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
    },
    {
      "label": "AI 투자·자본시장",
      "url": "https://news.google.com/rss/search?q=(%22AI%20funding%22%20OR%20%22AI%20IPO%22%20OR%20%22AI%20M%26A%22%20OR%20%22AI%20stocks%22%20OR%20%22AI%20capex%22%20OR%20%22AI%20valuation%22%20OR%20%22AI%20earnings%22)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
    },
    {
      "label": "AI 서비스·클라우드",
      "url": "https://news.google.com/rss/search?q=(%22AI%20agent%22%20OR%20%22enterprise%20AI%22%20OR%20%22AI%20cloud%22%20OR%20%22AI%20datacenter%22%20OR%20%22LLM%20inference%22%20OR%20%22AI%20search%22)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
    },
    {
      "label": "NVIDIA 이슈",
      "url": "https://news.google.com/rss/search?q=(NVIDIA%20OR%20Nvidia)%20(AI%20OR%20GPU%20OR%20Blackwell%20OR%20Rubin%20OR%20%22AI%20chip%22%20OR%20datacenter%20OR%20inference)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
    },
    {
      "label": "Google AI 이슈",
      "url": "https://news.google.com/rss/search?q=(Google%20OR%20Alphabet%20OR%20Gemini%20OR%20TPU%20OR%20DeepMind)%20(AI%20OR%20%22AI%20chip%22%20OR%20datacenter%20OR%20cloud%20OR%20inference)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
    },
    {
      "label": "해외 빅테크 국내 보도",
      "url": "https://news.google.com/rss/search?q=(%EC%97%94%EB%B9%84%EB%94%94%EC%95%84%20OR%20NVIDIA%20OR%20%EA%B5%AC%EA%B8%80%20OR%20Google%20OR%20%EC%95%8C%ED%8C%8C%EB%B2%B3%20OR%20%EC%A0%9C%EB%AF%B8%EB%82%98%EC%9D%B4%20OR%20Gemini%20OR%20%EB%94%A5%EB%A7%88%EC%9D%B8%EB%93%9C%20OR%20DeepMind)%20(AI%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%20OR%20%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20GPU%20OR%20TPU%20OR%20%EB%8D%B0%EC%9D%B4%ED%84%B0%EC%84%BC%ED%84%B0%20OR%20%ED%81%B4%EB%9D%BC%EC%9A%B0%EB%93%9C%20OR%20%EC%B6%94%EB%A1%A0)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "해외 AI반도체",
      "url": "https://news.google.com/rss/search?q=(%22AI%20chip%22%20OR%20NPU%20OR%20%22AI%20accelerator%22%20OR%20%22inference%20chip%22)%20(AMD%20OR%20Broadcom%20OR%20TSMC%20OR%20Arm%20OR%20Samsung%20OR%20SK%20hynix)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
    },
    {
      "label": "해외 정책·투자",
      "url": "https://news.google.com/rss/search?q=(%22AI%20semiconductor%22%20OR%20%22advanced%20chips%22%20OR%20%22AI%20infrastructure%22)%20(policy%20OR%20subsidy%20OR%20export%20OR%20investment%20OR%20sovereign%20AI)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
    },
    {
      "label": "국내 NPU 기업",
      "url": "https://news.google.com/rss/search?q=(%EB%A6%AC%EB%B2%A8%EB%A6%AC%EC%98%A8%20OR%20%ED%93%A8%EB%A6%AC%EC%98%A4%EC%82%ACAI%20OR%20%ED%93%A8%EB%A6%AC%EC%98%A4%EC%82%AC%20OR%20%ED%95%98%EC%9D%B4%ED%8D%BC%EC%97%91%EC%85%80%20OR%20%EB%94%A5%EC%97%91%EC%8A%A4%20OR%20%EB%AA%A8%EB%B9%8C%EB%A6%B0%ED%8A%B8%20OR%20K-%EC%97%94%EB%B9%84%EB%94%94%EC%95%84%20OR%20NPU)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "리벨리온",
      "url": "https://news.google.com/rss/search?q=(%EB%A6%AC%EB%B2%A8%EB%A6%AC%EC%98%A8%20OR%20Rebellions)%20(NPU%20OR%20AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%20%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%EB%8D%B0%EC%9D%B4%ED%84%B0%EC%84%BC%ED%84%B0%20OR%20%EC%B6%94%EB%A1%A0%20OR%20K-%EC%97%94%EB%B9%84%EB%94%94%EC%95%84)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "퓨리오사AI",
      "url": "https://news.google.com/rss/search?q=(%ED%93%A8%EB%A6%AC%EC%98%A4%EC%82%ACAI%20OR%20%ED%93%A8%EB%A6%AC%EC%98%A4%EC%82%AC%20OR%20FuriosaAI%20OR%20Furiosa)%20(NPU%20OR%20AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%20%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20RNGD%20OR%20%EC%B6%94%EB%A1%A0%20OR%20K-%EC%97%94%EB%B9%84%EB%94%94%EC%95%84)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "하이퍼엑셀",
      "url": "https://news.google.com/rss/search?q=(%ED%95%98%EC%9D%B4%ED%8D%BC%EC%97%91%EC%85%80%20OR%20HyperAccel)%20(NPU%20OR%20AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%20%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20LLM%20OR%20%EC%B6%94%EB%A1%A0%20OR%20K-%EC%97%94%EB%B9%84%EB%94%94%EC%95%84)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "하이퍼엑셀 확장",
      "url": "https://news.google.com/rss/search?q=(%ED%95%98%EC%9D%B4%ED%8D%BC%EC%97%91%EC%85%80%20OR%20HyperAccel%20OR%20HyperDex)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "HyperAccel global",
      "url": "https://news.google.com/rss/search?q=(%22HyperAccel%22%20OR%20%22HyperDex%22%20OR%20%22Latency%20Processing%20Unit%22)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
    },
    {
      "label": "딥엑스",
      "url": "https://news.google.com/rss/search?q=(%EB%94%A5%EC%97%91%EC%8A%A4%20OR%20DEEPX)%20(NPU%20OR%20%EC%98%A8%EB%94%94%EB%B0%94%EC%9D%B4%EC%8A%A4%20AI%20OR%20AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%20%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%EC%97%A3%EC%A7%80AI%20OR%20K-%EC%97%94%EB%B9%84%EB%94%94%EC%95%84)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "모빌린트",
      "url": "https://news.google.com/rss/search?q=(%EB%AA%A8%EB%B9%8C%EB%A6%B0%ED%8A%B8%20OR%20Mobilint)%20(NPU%20OR%20AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%20%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%EC%97%90%EC%A7%80%20AI%20OR%20%EC%B6%94%EB%A1%A0%20OR%20K-%EC%97%94%EB%B9%84%EB%94%94%EC%95%84)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "모빌린트 확장",
      "url": "https://news.google.com/rss/search?q=%EB%AA%A8%EB%B9%8C%EB%A6%B0%ED%8A%B8%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "Mobilint global",
      "url": "https://news.google.com/rss/search?q=Mobilint%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
    },
    {
      "label": "국내 AI 시장",
      "url": "https://news.google.com/rss/search?q=(%EC%83%9D%EC%84%B1%ED%98%95%20AI%20OR%20AI%20%EC%97%90%EC%9D%B4%EC%A0%84%ED%8A%B8%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%20%EC%84%9C%EB%B9%84%EC%8A%A4%20OR%20AI%20%EB%8D%B0%EC%9D%B4%ED%84%B0%EC%84%BC%ED%84%B0%20OR%20%EC%98%A8%EB%94%94%EB%B0%94%EC%9D%B4%EC%8A%A4%20AI%20OR%20AI%20%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20AI%20%ED%88%AC%EC%9E%90%20OR%20AI%20%EB%A7%A4%EC%B6%9C%20OR%20AI%20%EC%88%98%EC%9A%94%20OR%20AI%20%EB%8F%84%EC%9E%85%20OR%20AI%20%EC%8A%A4%ED%83%80%ED%8A%B8%EC%97%85%20OR%20AI%20%EC%84%9C%EB%B9%84%EC%8A%A4)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "국내 AI 정책",
      "url": "https://news.google.com/rss/search?q=(NPU%20OR%20AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%22AI%20%EB%B0%98%EB%8F%84%EC%B2%B4%22%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%22%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%20%EB%B0%98%EB%8F%84%EC%B2%B4%22%20OR%20%22%EA%B5%AD%EA%B0%80%20AI%22%20OR%20%22AI%20%EC%BB%B4%ED%93%A8%ED%8C%85%22%20OR%20%EB%8D%B0%EC%9D%B4%ED%84%B0%EC%84%BC%ED%84%B0)%20(%EC%A0%95%EC%B1%85%20OR%20%EC%98%88%EC%82%B0%20OR%20%ED%88%AC%EC%9E%90%20OR%20%EC%82%AC%EC%97%85%20OR%20%EC%A1%B0%EB%8B%AC)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "NIPA·과기정통부 정책",
      "url": "https://news.google.com/rss/search?q=(NIPA%20OR%20%EC%A0%95%EB%B3%B4%ED%86%B5%EC%8B%A0%EC%82%B0%EC%97%85%EC%A7%84%ED%9D%A5%EC%9B%90%20OR%20%EA%B3%BC%EA%B8%B0%EC%A0%95%ED%86%B5%EB%B6%80%20OR%20%EA%B3%BC%ED%95%99%EA%B8%B0%EC%88%A0%EC%A0%95%EB%B3%B4%ED%86%B5%EC%8B%A0%EB%B6%80%20OR%20IITP%20OR%20%EC%A0%95%EB%B3%B4%ED%86%B5%EC%8B%A0%EA%B8%B0%ED%9A%8D%ED%8F%89%EA%B0%80%EC%9B%90)%20(AI%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%20OR%20AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20NPU%20OR%20%EB%8D%B0%EC%9D%B4%ED%84%B0%EC%84%BC%ED%84%B0%20OR%20%EC%82%AC%EC%97%85%EA%B3%B5%EA%B3%A0%20OR%20%EB%B3%B4%EB%8F%84%EC%9E%90%EB%A3%8C%20OR%20%EC%A7%80%EC%9B%90%EC%82%AC%EC%97%85%20OR%20%EA%B3%B5%EB%AA%A8)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "과기정통부 AI반도체",
      "url": "https://news.google.com/rss/search?q=%EA%B3%BC%EA%B8%B0%EC%A0%95%ED%86%B5%EB%B6%80%20AI%20%EB%B0%98%EB%8F%84%EC%B2%B4%20NPU%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%EB%B0%98%EB%8F%84%EC%B2%B4%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "NIPA AI반도체",
      "url": "https://news.google.com/rss/search?q=%EC%A0%95%EB%B3%B4%ED%86%B5%EC%8B%A0%EC%82%B0%EC%97%85%EC%A7%84%ED%9D%A5%EC%9B%90%20NIPA%20AI%EB%B0%98%EB%8F%84%EC%B2%B4%20NPU%20%EC%A7%80%EC%9B%90%EC%82%AC%EC%97%85%20%EC%82%AC%EC%97%85%EA%B3%B5%EA%B3%A0%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "AI반도체 공공사업",
      "url": "https://news.google.com/rss/search?q=(AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20NPU%20OR%20K-%EC%97%94%EB%B9%84%EB%94%94%EC%95%84%20OR%20%EA%B5%AD%EC%82%B0%20AI%EB%B0%98%EB%8F%84%EC%B2%B4)%20(%EB%B3%B4%EB%8F%84%EC%9E%90%EB%A3%8C%20OR%20%EC%82%AC%EC%97%85%EA%B3%B5%EA%B3%A0%20OR%20%EC%A7%80%EC%9B%90%EC%82%AC%EC%97%85%20OR%20%EA%B3%B5%EB%AA%A8%20OR%20%EC%8B%A4%EC%A6%9D%20OR%20%EB%B0%94%EC%9A%B0%EC%B2%98%20OR%20%EC%A1%B0%EB%8B%AC%20OR%20%EA%B3%BC%EA%B8%B0%EC%A0%95%ED%86%B5%EB%B6%80%20OR%20NIPA)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "정부 NPU 정책·예산",
      "url": "https://news.google.com/rss/search?q=(NPU%20OR%20AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%22AI%20%EB%B0%98%EB%8F%84%EC%B2%B4%22%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%22%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%20%EB%B0%98%EB%8F%84%EC%B2%B4%22)%20(%EC%A0%95%EB%B6%80%20OR%20%EB%B6%80%EC%B2%98%20OR%20%EA%B3%BC%EA%B8%B0%EC%A0%95%ED%86%B5%EB%B6%80%20OR%20%EC%82%B0%EC%97%85%EB%B6%80%20OR%20%EC%A4%91%EA%B8%B0%EB%B6%80%20OR%20%ED%96%89%EC%95%88%EB%B6%80%20OR%20%EA%B8%B0%EC%9E%AC%EB%B6%80%20OR%20%EC%A1%B0%EB%8B%AC%EC%B2%AD%20OR%20%EA%B5%AD%ED%9A%8C)%20(%EC%A0%95%EC%B1%85%20OR%20%EC%98%88%EC%82%B0%20OR%20%EA%B5%AD%EB%B9%84%20OR%20%EA%B3%B5%EB%AA%A8%20OR%20%EC%8B%A4%EC%A6%9D%20OR%20%EB%8F%84%EC%9E%85%20OR%20%EC%A1%B0%EB%8B%AC%20OR%20%EC%A7%80%EC%9B%90)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "지자체 NPU 정책·사업",
      "url": "https://news.google.com/rss/search?q=(NPU%20OR%20AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%22AI%20%EB%B0%98%EB%8F%84%EC%B2%B4%22%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%22%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%20%EB%B0%98%EB%8F%84%EC%B2%B4%22)%20(%EC%A7%80%EC%9E%90%EC%B2%B4%20OR%20%EC%A7%80%EB%B0%A9%EC%A0%95%EB%B6%80%20OR%20%EC%A7%80%EB%B0%A9%EC%9E%90%EC%B9%98%EB%8B%A8%EC%B2%B4%20OR%20%EA%B4%91%EC%97%AD%EC%8B%9C%20OR%20%ED%8A%B9%EB%B3%84%EC%8B%9C%20OR%20%ED%8A%B9%EB%B3%84%EC%9E%90%EC%B9%98%EB%8F%84%20OR%20%EB%8F%84%EC%B2%AD%20OR%20%EC%8B%9C%EC%B2%AD%20OR%20%EA%B5%B0%EC%B2%AD%20OR%20%EA%B5%AC%EC%B2%AD%20OR%20%EC%A7%80%EB%B0%A9%EC%9D%98%ED%9A%8C)%20(%EC%98%88%EC%82%B0%20OR%20%EA%B5%AD%EB%B9%84%20OR%20%EC%82%AC%EC%97%85%20OR%20%EC%8B%A4%EC%A6%9D%20OR%20%EB%8F%84%EC%9E%85%20OR%20%EA%B5%AC%EC%B6%95%20OR%20%EC%A7%80%EC%9B%90%20OR%20%EC%A1%B0%EB%8B%AC)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "지역 NPU 국비·실증",
      "url": "https://news.google.com/rss/search?q=(NPU%20OR%20AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%22AI%20%EB%B0%98%EB%8F%84%EC%B2%B4%22%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%22%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%20%EB%B0%98%EB%8F%84%EC%B2%B4%22)%20(%EC%84%9C%EC%9A%B8%20OR%20%EB%B6%80%EC%82%B0%20OR%20%EB%8C%80%EA%B5%AC%20OR%20%EC%9D%B8%EC%B2%9C%20OR%20%EA%B4%91%EC%A3%BC%20OR%20%EB%8C%80%EC%A0%84%20OR%20%EC%9A%B8%EC%82%B0%20OR%20%EC%84%B8%EC%A2%85%20OR%20%EA%B2%BD%EA%B8%B0%20OR%20%EA%B0%95%EC%9B%90%20OR%20%EC%B6%A9%EB%B6%81%20OR%20%EC%B6%A9%EC%B2%AD%EB%B6%81%EB%8F%84%20OR%20%EC%B6%A9%EB%82%A8%20OR%20%EC%B6%A9%EC%B2%AD%EB%82%A8%EB%8F%84%20OR%20%EC%A0%84%EB%B6%81%20OR%20%EC%A0%84%EB%82%A8%20OR%20%EA%B2%BD%EB%B6%81%20OR%20%EA%B2%BD%EB%82%A8%20OR%20%EC%A0%9C%EC%A3%BC)%20(%EC%98%88%EC%82%B0%20OR%20%EA%B5%AD%EB%B9%84%20OR%20%EC%8B%A4%EC%A6%9D%20OR%20%EA%B3%B5%EB%AA%A8%20OR%20%EB%8F%84%EC%9E%85%20OR%20%EA%B5%AC%EC%B6%95%20OR%20%EC%A1%B0%EB%8B%AC)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "공공·지역기관 NPU 수요",
      "url": "https://news.google.com/rss/search?q=(NPU%20OR%20AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%22AI%20%EB%B0%98%EB%8F%84%EC%B2%B4%22%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%22%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%20%EB%B0%98%EB%8F%84%EC%B2%B4%22)%20(%EA%B3%B5%EA%B3%B5%EA%B8%B0%EA%B4%80%20OR%20%ED%85%8C%ED%81%AC%EB%85%B8%ED%8C%8C%ED%81%AC%20OR%20%EC%A0%95%EB%B3%B4%EC%82%B0%EC%97%85%EC%A7%84%ED%9D%A5%EC%9B%90%20OR%20%EC%A0%95%EB%B3%B4%EB%AC%B8%ED%99%94%EC%82%B0%EC%97%85%EC%A7%84%ED%9D%A5%EC%9B%90%20OR%20%EA%B2%BD%EC%A0%9C%EC%A7%84%ED%9D%A5%EC%9B%90%20OR%20%EC%82%B0%EC%97%85%EC%A7%84%ED%9D%A5%EC%9B%90%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%EC%82%B0%EC%97%85%EC%9C%B5%ED%95%A9%EC%82%AC%EC%97%85%EB%8B%A8)%20(%EC%8B%A4%EC%A6%9D%20OR%20%EB%8F%84%EC%9E%85%20OR%20%EA%B5%AC%EB%A7%A4%20OR%20%EC%A1%B0%EB%8B%AC%20OR%20%EA%B5%AC%EC%B6%95%20OR%20%EA%B3%B5%EB%AA%A8%20OR%20%EC%A7%80%EC%9B%90%EC%82%AC%EC%97%85%20OR%20%EB%8D%B0%EC%9D%B4%ED%84%B0%EC%84%BC%ED%84%B0)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "가속기 운영 SW",
      "url": "https://news.google.com/rss/search?q=(vLLM%20OR%20SGLang%20OR%20ROCm%20OR%20%22AI%20compiler%22%20OR%20%22inference%20runtime%22%20OR%20%22GPU%20orchestration%22%20OR%20%22inference%20kernel%22%20OR%20OpenShell%20OR%20%22agent%20safety%20platform%22)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
    },
    {
      "label": "메모리·패키징·인터커넥트",
      "url": "https://news.google.com/rss/search?q=(HBM%20OR%20CoWoS%20OR%20UCIe%20OR%20CXL%20OR%20%22silicon%20photonics%22%20OR%20%22advanced%20packaging%22)%20(AI%20OR%20accelerator%20OR%20semiconductor)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
    },
    {
      "label": "국내 메모리·AI 인프라",
      "url": "https://news.google.com/rss/search?q=(HBM%20OR%20%ED%8C%A8%ED%82%A4%EC%A7%95%20OR%20%EC%9D%B8%ED%84%B0%EC%BB%A4%EB%84%A5%ED%8A%B8%20OR%20%EC%95%A1%EC%B2%B4%EB%83%89%EA%B0%81%20OR%20%EC%BB%B4%ED%8C%8C%EC%9D%BC%EB%9F%AC%20OR%20%EC%98%A4%EC%BC%80%EC%8A%A4%ED%8A%B8%EB%A0%88%EC%9D%B4%EC%85%98)%20(AI%20OR%20%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%EB%8D%B0%EC%9D%B4%ED%84%B0%EC%84%BC%ED%84%B0)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "정부·공공기관 공식자료",
      "url": "https://news.google.com/rss/search?q=(site%3Amsit.go.kr%20OR%20site%3Anipa.kr%20OR%20site%3Aiitp.kr%20OR%20site%3Akorea.kr%20OR%20site%3Amotir.go.kr)%20(NPU%20OR%20AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20AI%EC%BB%B4%ED%93%A8%ED%8C%85)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "반도체 기업 공식발표",
      "url": "https://news.google.com/rss/search?q=(site%3Anewsroom.amd.com%20OR%20site%3Anews.skhynix.com%20OR%20site%3Anews.samsung.com%20OR%20site%3Apr.tsmc.com%20OR%20site%3Abroadcom.com)%20(AI%20OR%20HBM%20OR%20accelerator%20OR%20packaging)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
    },
    {
      "label": "국산 NPU 실증·협력",
      "url": "https://news.google.com/rss/search?q=(NPU%20OR%20AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%22AI%20%EB%B0%98%EB%8F%84%EC%B2%B4%22)%20(%EC%8B%A4%EC%A6%9D%20OR%20%22K-Perf%22%20OR%20%EC%82%B0%EB%8B%A8%20OR%20%EA%B5%AD%EC%82%B0%20OR%20%EA%B3%B5%EB%8F%99%EA%B0%9C%EB%B0%9C%20OR%20%ED%95%B4%EC%99%B8%ED%98%91%EB%A0%A5%20OR%20%EC%9D%B4%EA%B8%B0%EC%A2%85%20OR%20%EC%9D%B8%EB%A0%A5%EC%96%91%EC%84%B1)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "AI반도체 정책금융·집행",
      "url": "https://news.google.com/rss/search?q=(NPU%20OR%20AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%22AI%20%EB%B0%98%EB%8F%84%EC%B2%B4%22)%20(%EC%A0%95%EC%B1%85%EA%B8%88%EC%9C%B5%20OR%20%EA%B8%88%EC%9C%B5%EC%9C%84%20OR%20%ED%8E%80%EB%93%9C%20OR%20%EB%AF%BC%EA%B0%84%EB%A7%A4%EC%B9%AD%20OR%20%EC%A7%91%ED%96%89%20OR%20%EC%97%B0%EA%B5%AC%EC%86%8C%20OR%20%EC%9D%B8%EB%A0%A5%EC%96%91%EC%84%B1)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "지역 AI·반도체 산업금융",
      "url": "https://news.google.com/rss/search?q=(AI%20OR%20%EC%9D%B8%EA%B3%B5%EC%A7%80%EB%8A%A5%20OR%20%EB%B0%98%EB%8F%84%EC%B2%B4)%20(%EA%B8%88%EC%9C%B5%ED%97%88%EB%B8%8C%20OR%20%EC%A0%84%EB%9E%B5%EC%82%B0%EC%97%85%20OR%20%EC%A7%80%EC%97%AD%EC%82%B0%EC%97%85)%20(%EA%B8%88%EC%9C%B5%20OR%20%ED%88%AC%EC%9E%90%20OR%20%EB%8C%80%EC%B6%9C%20OR%20%EB%B3%B4%EC%A6%9D)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "AI반도체 시장·수급",
      "url": "https://news.google.com/rss/search?q=(AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%22AI%20%EB%B0%98%EB%8F%84%EC%B2%B4%22%20OR%20AMD%20OR%20%EB%B8%8C%EB%A1%9C%EB%93%9C%EC%BB%B4%20OR%20%EB%A7%88%EB%B2%A8%20OR%20TPU)%20(%EC%A3%BC%EA%B0%80%20OR%20%EC%88%98%EA%B8%89%20OR%20%ED%88%AC%EC%9E%90%EC%8B%AC%EB%A6%AC%20OR%20%EB%A7%A4%EC%B6%9C%EC%A0%84%EB%A7%9D%20OR%20%EA%B0%95%EC%84%B8)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "국내 가속기 운영 SW 보도",
      "url": "https://news.google.com/rss/search?q=(GPU%20OR%20NPU%20OR%20%EA%B0%80%EC%86%8D%EA%B8%B0%20OR%20ROCm%20OR%20CUDA)%20(%EC%BB%B4%ED%8C%8C%EC%9D%BC%EB%9F%AC%20OR%20%EB%9F%B0%ED%83%80%EC%9E%84%20OR%20%EC%BB%A4%EB%84%90%20OR%20%EC%98%A4%EC%BC%80%EC%8A%A4%ED%8A%B8%EB%A0%88%EC%9D%B4%EC%85%98%20OR%20%EC%B6%94%EB%A1%A0%EC%B5%9C%EC%A0%81%ED%99%94%20OR%20%EC%9D%B4%EA%B8%B0%EC%A2%85%20OR%20%EB%B3%B4%EC%95%88)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "글로벌 기업·한국 반도체 협력",
      "url": "https://news.google.com/rss/search?q=(AMD%20OR%20%EC%97%94%EB%B9%84%EB%94%94%EC%95%84%20OR%20NVIDIA%20OR%20Arm%20OR%20%EC%95%84%EB%A7%88%EC%A1%B4%20OR%20AWS%20OR%20%EA%B5%AC%EA%B8%80%20OR%20%EB%A7%88%EC%9D%B4%ED%81%AC%EB%A1%9C%EC%86%8C%ED%94%84%ED%8A%B8)%20(%ED%95%9C%EA%B5%AD%20OR%20%EA%B5%AD%EB%82%B4%20OR%20%EA%B5%AD%EC%82%B0)%20(%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%EA%B0%80%EC%86%8D%EA%B8%B0%20OR%20NPU)%20(%ED%98%91%EB%A0%A5%20OR%20%ED%9A%8C%EB%8F%99%20OR%20%EC%97%85%EB%AC%B4%ED%98%91%EC%9D%98%20OR%20%EA%B3%B5%EB%8F%99%EA%B0%9C%EB%B0%9C%20OR%20%EC%83%9D%ED%83%9C%EA%B3%84)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "반도체 클러스터·정책 실행",
      "url": "https://news.google.com/rss/search?q=(%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20AI%EB%B0%98%EB%8F%84%EC%B2%B4)%20(%ED%81%B4%EB%9F%AC%EC%8A%A4%ED%84%B0%20OR%20%EC%82%B0%EC%97%85%EB%8B%A8%EC%A7%80%20OR%20%EC%82%B0%EB%8B%A8)%20(%EC%82%B0%EC%97%85%EB%B6%80%20OR%20%EC%82%B0%EC%97%85%EC%9E%A5%EA%B4%80%20OR%20%EC%A0%95%EB%B6%80%20OR%20%EC%A7%80%EC%9E%90%EC%B2%B4%20OR%20%EC%A0%84%EB%A0%A5%20OR%20%EC%9A%A9%EC%88%98%20OR%20%EB%B6%80%EC%A7%80%20OR%20%EC%9D%B8%ED%97%88%EA%B0%80%20OR%20%ED%88%AC%EC%9E%90)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "AI칩·SW 전략적 인수·제휴",
      "url": "https://news.google.com/rss/search?q=(AI%EC%B9%A9%20OR%20AI%EB%B0%98%EB%8F%84%EC%B2%B4%20OR%20%22AI%20%EB%B0%98%EB%8F%84%EC%B2%B4%22%20OR%20%EA%B0%80%EC%86%8D%EA%B8%B0%20OR%20GPU%20OR%20%ED%8A%B8%EB%A0%88%EC%9D%B4%EB%8B%88%EC%97%84%20OR%20Trainium%20OR%20CUDA)%20(%EC%9D%B8%EC%88%98%20OR%20%EC%9D%B8%EC%88%98%ED%98%91%EC%83%81%20OR%20%EC%9D%B8%EC%88%98%ED%95%A9%EB%B3%91%20OR%20%EC%A0%9C%ED%9C%B4)%20(%EC%86%8C%ED%94%84%ED%8A%B8%EC%9B%A8%EC%96%B4%20OR%20%EC%BB%B4%ED%8C%8C%EC%9D%BC%EB%9F%AC%20OR%20%EB%9F%B0%ED%83%80%EC%9E%84%20OR%20%EA%B0%9C%EB%B0%9C%EC%9E%90%20OR%20%EC%83%9D%ED%83%9C%EA%B3%84%20OR%20%EC%9E%90%EC%B2%B4%EC%B9%A9)%20when%3A3d&hl=ko&gl=KR&ceid=KR:ko"
    },
    {
      "label": "글로벌 가속기 전략적 거래",
      "url": "https://news.google.com/rss/search?q=(%22AI%20chip%22%20OR%20accelerator%20OR%20GPU%20OR%20Trainium%20OR%20CUDA)%20(acquisition%20OR%20acquire%20OR%20takeover%20OR%20partnership)%20(software%20OR%20compiler%20OR%20runtime%20OR%20portability%20OR%20ecosystem)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
    },
    {
      "label": "NVIDIA 공식 기술발표",
      "url": "https://blogs.nvidia.com/feed/"
    },
    {
      "label": "NVIDIA 공식 보도자료",
      "url": "https://nvidianews.nvidia.com/releases.xml"
    }
  ]
};
