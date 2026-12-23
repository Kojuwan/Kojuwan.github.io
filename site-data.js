/* 포트폴리오 사이트 내용 데이터
   - 글자는 따옴표 안만 고쳐요. 줄바꿈은 \n 으로 적어요.
   - 이미지·영상·PDF는 assets 폴더에 같은 이름으로 덮어쓰거나, 새 파일을 넣고 여기 경로를 바꿔요.
   - 자세한 안내는 README.txt 를 보세요. */
window.SITE_DATA = {
  "v": 1,
  "meta": {
    "title": "고주완 포트폴리오"
  },
  "theme": {
    "padX": 90,
    "padXm": 20,
    "bg": "#0d0d0e",
    "fg": "#f5f0e1",
    "sub": "#9c978c",
    "h2": 56,
    "body": 18,
    "subFs": 22,
    "secGap": 95,
    "hdGap": 55,
    "bodyMax": 850,
    "pillH": 37,
    "pillFs": 16,
    "pillPx": 23,
    "pillBw": 1.5,
    "pdfDy": 0
  },
  "nav": {
    "logo": null,
    "logoText": "고주완 입니다.",
    "logoH": 25,
    "items": [
      {
        "label": "Works",
        "target": "works"
      },
      {
        "label": "Timeline",
        "target": "timeline"
      },
      {
        "label": "About",
        "target": "tools"
      },
      {
        "label": "Contact",
        "target": "contact"
      }
    ],
    "gap": 65,
    "fs": 20,
    "h": 60,
    "bgMode": "glass",
    "bg": "#000000",
    "alpha": 0.58,
    "blur": 14,
    "dim": 0.5
  },
  "hero": {
    "video": "assets/HeroVideo_3.mp4",
    "image": null,
    "vh": 98,
    "vw": 57,
    "vx": 100,
    "grad": {
      "color": "#000000",
      "lSolid": 47,
      "lFade": 24.5,
      "rSolid": 3,
      "rFade": 14.5
    },
    "kinetic": {
      "v": 1,
      "w": 1920,
      "h": 1080,
      "speed": 1.17,
      "loop": 1,
      "tail": 1.5,
      "fit": "contain",
      "bg": {
        "mode": "media",
        "color": "#000000",
        "fit": "cover",
        "pos": "center"
      },
      "guides": 0,
      "dim": {
        "on": 0,
        "mode": "left",
        "color": "#000000",
        "alpha": 1,
        "alpha2": 0,
        "from": 0.565,
        "to": 0.625
      },
      "clips": [
        {
          "id": "fnsagh1",
          "text": "껍데기는| 가라.",
          "unit": "char",
          "anchor": "after",
          "gap": 0,
          "life": 0.95,
          "seed": 1,
          "st": {
            "size": 137.5,
            "track": -0.05,
            "lh": 1.04,
            "align": "left",
            "x": 0.038,
            "y": 0.472,
            "upper": 0,
            "color": "#ffffff",
            "stroke": 0,
            "strokeColor": "#000000",
            "shadow": {
              "on": 0,
              "blur": 0,
              "alpha": 0,
              "oy": 0,
              "ox": 0,
              "color": "#000000"
            },
            "hollow": 1,
            "hollowW": 2
          },
          "in": {
            "preset": "type",
            "dur": 0.03,
            "stag": 0.085,
            "order": "forward",
            "ease": {
              "type": "steps",
              "n": 4
            },
            "prm": {
              "cursor": 1,
              "shape": "bar",
              "cw": 0.1,
              "bw": 0.62,
              "blink": 1.4,
              "hide": 0
            }
          },
          "out": {
            "preset": "cut",
            "dur": 0.02,
            "stag": 0,
            "order": "forward",
            "ease": {
              "type": "linear"
            },
            "prm": {}
          },
          "idle": {
            "type": "none"
          },
          "box": {
            "on": 0,
            "color": "#ffffff",
            "text": "#0b0b0b",
            "padX": 0.22,
            "padY": 0.1,
            "radius": 0,
            "alpha": 1,
            "inAnim": "grow",
            "dur": 0.3,
            "outAnim": "right",
            "odur": 0.26
          },
          "echo": {
            "n": 0,
            "gap": 1,
            "mode": "outline",
            "width": 2,
            "alpha": 0.9,
            "fall": 0.75,
            "stag": 0.05
          },
          "quick": null,
          "part": {
            "on": 0,
            "text": "",
            "hollowIn": 0,
            "delay": 0,
            "in": {
              "preset": "drop",
              "dur": 0.45,
              "stag": 0,
              "order": "forward",
              "ease": {
                "type": "bezier",
                "x1": 0.05,
                "y1": 0.85,
                "x2": 0.1,
                "y2": 1
              },
              "prm": {
                "dist": 0.8,
                "rot": 0,
                "fade": 0
              }
            }
          },
          "hit": {
            "on": 0,
            "mode": "y",
            "target": "all",
            "at": 0.5,
            "dur": 0.25,
            "amp": 10,
            "n": 1,
            "origin": "self"
          },
          "swap": {
            "on": 0,
            "color": "",
            "cd": 0.35,
            "rd": 0.45,
            "pad": 0.04
          },
          "pause": 0.4
        },
        {
          "id": "1kvppgi",
          "text": "진짜 껍데기",
          "unit": "char",
          "anchor": "after",
          "gap": 0,
          "life": 0.75,
          "seed": 4,
          "st": {
            "size": 137,
            "track": -0.028,
            "lh": 1.04,
            "align": "left",
            "x": 0.038,
            "y": 0.473,
            "upper": 0,
            "color": "#f5f0e1",
            "stroke": 0,
            "strokeColor": "#000000",
            "shadow": {
              "on": 0,
              "blur": 0,
              "alpha": 0,
              "oy": 0,
              "ox": 0,
              "color": "#000000"
            }
          },
          "in": {
            "preset": "cut",
            "dur": 0.02,
            "stag": 0,
            "order": "forward",
            "ease": {
              "type": "linear"
            },
            "prm": {}
          },
          "out": {
            "preset": "cut",
            "dur": 0.02,
            "stag": 0,
            "order": "forward",
            "ease": {
              "type": "linear"
            },
            "prm": {}
          },
          "idle": {
            "type": "none"
          },
          "box": {
            "on": 0,
            "color": "#ffffff",
            "text": "#0b0b0b",
            "padX": 0.22,
            "padY": 0.1,
            "radius": 0,
            "alpha": 1,
            "inAnim": "grow",
            "dur": 0.3,
            "outAnim": "right",
            "odur": 0.26
          },
          "echo": {
            "n": 0,
            "gap": 1,
            "mode": "outline",
            "width": 2,
            "alpha": 0.9,
            "fall": 0.75,
            "stag": 0.05
          },
          "quick": null,
          "part": {
            "on": 1,
            "text": "진짜",
            "hollowIn": 1,
            "delay": 0.2,
            "in": {
              "preset": "drop",
              "dur": 0.2,
              "stag": 0,
              "order": "forward",
              "ease": {
                "type": "bezier",
                "x1": 0.5,
                "y1": 0,
                "x2": 0.75,
                "y2": 0
              },
              "prm": {
                "dist": 0.73,
                "rot": 0,
                "fade": 0
              }
            },
            "holdStart": 1
          },
          "hit": {
            "on": 1,
            "mode": "y",
            "target": "rest",
            "at": 0.48,
            "dur": 0.07,
            "amp": 35,
            "n": 1,
            "origin": "self"
          },
          "swap": {
            "on": 0,
            "color": "",
            "cd": 0.35,
            "rd": 0.45,
            "pad": 0.04
          }
        },
        {
          "id": "8tprqsq",
          "text": "{0.85}내용을 담을\n진짜 껍데기",
          "unit": "char",
          "anchor": "after",
          "gap": 0,
          "life": 0.6,
          "seed": 5,
          "st": {
            "size": 118,
            "track": -0.02,
            "lh": 1.018,
            "align": "left",
            "x": 0.038,
            "y": 0.4984,
            "upper": 0,
            "color": "#f5f0e1",
            "stroke": 0,
            "strokeColor": "#000000",
            "shadow": {
              "on": 0,
              "blur": 0,
              "alpha": 0,
              "oy": 0,
              "ox": 0,
              "color": "#000000"
            }
          },
          "in": {
            "preset": "mask",
            "dur": 0.25,
            "stag": 0,
            "order": "forward",
            "ease": {
              "type": "bezier",
              "x1": 0.152,
              "y1": 2.5,
              "x2": 0.64,
              "y2": 1
            },
            "prm": {
              "dist": 0.45,
              "dir": "up"
            }
          },
          "out": {
            "preset": "cut",
            "dur": 0.35,
            "stag": 0,
            "order": "forward",
            "ease": {
              "type": "linear"
            },
            "prm": {}
          },
          "idle": {
            "type": "none"
          },
          "box": {
            "on": 0,
            "color": "#ffffff",
            "text": "#0b0b0b",
            "padX": 0.22,
            "padY": 0.1,
            "radius": 0,
            "alpha": 1,
            "inAnim": "grow",
            "dur": 0.3,
            "outAnim": "right",
            "odur": 0.26
          },
          "echo": {
            "n": 0,
            "gap": 1,
            "mode": "outline",
            "width": 2,
            "alpha": 0.9,
            "fall": 0.75,
            "stag": 0.05
          },
          "quick": null,
          "link": 1,
          "mdur": 0.25,
          "ndelay": 0.15,
          "mease": {
            "type": "bezier",
            "x1": 0.05,
            "y1": 0.85,
            "x2": 0.1,
            "y2": 1
          },
          "part": {
            "on": 0,
            "text": "",
            "hollowIn": 0,
            "delay": 0,
            "in": {
              "preset": "drop",
              "dur": 0.45,
              "stag": 0,
              "order": "forward",
              "ease": {
                "type": "bezier",
                "x1": 0.05,
                "y1": 0.85,
                "x2": 0.1,
                "y2": 1
              },
              "prm": {
                "dist": 0.8,
                "rot": 0,
                "fade": 0
              }
            }
          },
          "hit": {
            "on": 0,
            "mode": "y",
            "target": "all",
            "at": 0.5,
            "dur": 0.25,
            "amp": 10,
            "n": 1,
            "origin": "self"
          },
          "swap": {
            "on": 0,
            "color": "",
            "cd": 0.35,
            "rd": 0.45,
            "pad": 0.04
          }
        },
        {
          "id": "dwrkwpv",
          "text": "{0.85}내용을 담을\n진짜 디자인",
          "unit": "char",
          "anchor": "after",
          "gap": 0,
          "life": 1.25,
          "seed": 6,
          "st": {
            "size": 118,
            "track": -0.02,
            "lh": 1.018,
            "align": "left",
            "x": 0.038,
            "y": 0.4984,
            "upper": 0,
            "color": "#f5f0e1",
            "stroke": 0,
            "strokeColor": "#000000",
            "shadow": {
              "on": 0,
              "blur": 0,
              "alpha": 0,
              "oy": 0,
              "ox": 0,
              "color": "#000000"
            },
            "maskL": 1,
            "maskPad": 0.03,
            "maskSweep": 230
          },
          "in": {
            "preset": "cut",
            "dur": 0.02,
            "stag": 0,
            "order": "forward",
            "ease": {
              "type": "linear"
            },
            "prm": {}
          },
          "out": {
            "preset": "rise",
            "dur": 0.25,
            "stag": 0,
            "order": "forward",
            "ease": {
              "type": "bezier",
              "x1": 0.65,
              "y1": 0,
              "x2": 0.35,
              "y2": 1
            },
            "prm": {
              "dist": 2.77,
              "dir": "left",
              "fade": 0
            }
          },
          "idle": {
            "type": "none"
          },
          "box": {
            "on": 0,
            "color": "#ffffff",
            "text": "#0b0b0b",
            "padX": 0.22,
            "padY": 0.1,
            "radius": 0,
            "alpha": 1,
            "inAnim": "grow",
            "dur": 0.15,
            "outAnim": "right",
            "odur": 0.2
          },
          "echo": {
            "n": 0,
            "gap": 1,
            "mode": "outline",
            "width": 2,
            "alpha": 0.9,
            "fall": 0.75,
            "stag": 0.05
          },
          "quick": null,
          "link": 1,
          "mdur": 0.02,
          "swap": {
            "on": 1,
            "color": "",
            "cd": 0.25,
            "rd": 0.25,
            "pad": 0.04,
            "ease": {
              "type": "bezier",
              "x1": 0.65,
              "y1": 0,
              "x2": 0.35,
              "y2": 1
            }
          },
          "part": {
            "on": 0,
            "text": "",
            "hollowIn": 0,
            "delay": 0,
            "in": {
              "preset": "drop",
              "dur": 0.45,
              "stag": 0,
              "order": "forward",
              "ease": {
                "type": "bezier",
                "x1": 0.05,
                "y1": 0.85,
                "x2": 0.1,
                "y2": 1
              },
              "prm": {
                "dist": 0.8,
                "rot": 0,
                "fade": 0
              }
            }
          },
          "hit": {
            "on": 0,
            "mode": "y",
            "target": "all",
            "at": 0.5,
            "dur": 0.25,
            "amp": 10,
            "n": 1,
            "origin": "self"
          }
        },
        {
          "id": "91qk9yi",
          "text": "디자인",
          "unit": "char",
          "anchor": "after",
          "gap": 0,
          "life": 0.35,
          "seed": 7,
          "st": {
            "size": 118,
            "track": -0.01,
            "lh": 1.04,
            "align": "left",
            "x": 0.038,
            "y": 0.5565,
            "upper": 0,
            "color": "#f5f0e1",
            "stroke": 0,
            "strokeColor": "#000000",
            "shadow": {
              "on": 0,
              "blur": 0,
              "alpha": 0,
              "oy": 0,
              "ox": 0,
              "color": "#000000"
            },
            "maskL": 0
          },
          "in": {
            "preset": "cut",
            "dur": 0.02,
            "stag": 0,
            "order": "forward",
            "ease": {
              "type": "linear"
            },
            "prm": {}
          },
          "out": {
            "preset": "scramble",
            "dur": 0.02,
            "stag": 0.02,
            "order": "forward",
            "ease": {
              "type": "linear"
            },
            "prm": {
              "rate": 18,
              "chars": "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*@",
              "hangul": 1,
              "fade": 0
            }
          },
          "idle": {
            "type": "none"
          },
          "box": {
            "on": 0,
            "color": "#ffffff",
            "text": "#0b0b0b",
            "padX": 0.22,
            "padY": 0.1,
            "radius": 0,
            "alpha": 1,
            "inAnim": "grow",
            "dur": 0.3,
            "outAnim": "right",
            "odur": 0.26
          },
          "echo": {
            "n": 0,
            "gap": 1,
            "mode": "outline",
            "width": 2,
            "alpha": 0.9,
            "fall": 0.75,
            "stag": 0.05
          },
          "quick": null,
          "link": 1,
          "mdur": 0.4,
          "mease": {
            "type": "bezier",
            "x1": 0.65,
            "y1": 0,
            "x2": 0.35,
            "y2": 1
          },
          "hit": {
            "on": 1,
            "mode": "scale",
            "target": "all",
            "at": 0.65,
            "dur": 0.14,
            "amp": 0.35,
            "n": 1,
            "origin": "self"
          },
          "part": {
            "on": 0,
            "text": "",
            "hollowIn": 0,
            "delay": 0,
            "in": {
              "preset": "drop",
              "dur": 0.45,
              "stag": 0,
              "order": "forward",
              "ease": {
                "type": "bezier",
                "x1": 0.05,
                "y1": 0.85,
                "x2": 0.1,
                "y2": 1
              },
              "prm": {
                "dist": 0.8,
                "rot": 0,
                "fade": 0
              }
            }
          },
          "swap": {
            "on": 0,
            "color": "",
            "cd": 1.17,
            "rd": 0.45,
            "pad": 0.04
          }
        },
        {
          "id": "ml0zyxt",
          "text": "디자이너",
          "unit": "char",
          "anchor": "after",
          "gap": 0,
          "life": 0.4,
          "seed": 8,
          "st": {
            "size": 118,
            "track": -0.01,
            "lh": 1.04,
            "align": "left",
            "x": 0.038,
            "y": 0.5565,
            "upper": 0,
            "color": "#f5f0e1",
            "stroke": 0,
            "strokeColor": "#000000",
            "shadow": {
              "on": 0,
              "blur": 0,
              "alpha": 0,
              "oy": 0,
              "ox": 0,
              "color": "#000000"
            }
          },
          "in": {
            "preset": "cut",
            "dur": 0.02,
            "stag": 0,
            "order": "forward",
            "ease": {
              "type": "linear"
            },
            "prm": {}
          },
          "out": {
            "preset": "cut",
            "dur": 0.02,
            "stag": 0,
            "order": "forward",
            "ease": {
              "type": "linear"
            },
            "prm": {}
          },
          "idle": {
            "type": "none"
          },
          "box": {
            "on": 0,
            "color": "#ffffff",
            "text": "#0b0b0b",
            "padX": 0.22,
            "padY": 0.1,
            "radius": 0,
            "alpha": 1,
            "inAnim": "grow",
            "dur": 0.3,
            "outAnim": "right",
            "odur": 0.26
          },
          "echo": {
            "n": 0,
            "gap": 1,
            "mode": "outline",
            "width": 2,
            "alpha": 0.9,
            "fall": 0.75,
            "stag": 0.05
          },
          "quick": null,
          "link": 1,
          "mdur": 0.11,
          "part": {
            "on": 0,
            "text": "",
            "hollowIn": 0,
            "delay": 0,
            "in": {
              "preset": "drop",
              "dur": 0.45,
              "stag": 0,
              "order": "forward",
              "ease": {
                "type": "bezier",
                "x1": 0.05,
                "y1": 0.85,
                "x2": 0.1,
                "y2": 1
              },
              "prm": {
                "dist": 0.8,
                "rot": 0,
                "fade": 0
              }
            }
          },
          "hit": {
            "on": 0,
            "mode": "y",
            "target": "all",
            "at": 0.5,
            "dur": 0.25,
            "amp": 10,
            "n": 1,
            "origin": "self"
          },
          "swap": {
            "on": 0,
            "color": "",
            "cd": 0.35,
            "rd": 0.45,
            "pad": 0.04
          },
          "ndelay": 0.05
        },
        {
          "id": "ukp5ovp",
          "text": "{0.7}디자이너\n고주완",
          "unit": "char",
          "anchor": "after",
          "gap": 0,
          "life": 0.4,
          "seed": 9,
          "st": {
            "size": 168.5,
            "track": -0.01,
            "lh": 1.054,
            "align": "left",
            "x": 0.038,
            "y": 0.5466,
            "upper": 0,
            "color": "#f5f0e1",
            "stroke": 0,
            "strokeColor": "#000000",
            "shadow": {
              "on": 0,
              "blur": 0,
              "alpha": 0,
              "oy": 0,
              "ox": 0,
              "color": "#000000"
            }
          },
          "in": {
            "preset": "rise",
            "dur": 0.2,
            "stag": 0,
            "order": "forward",
            "ease": {
              "type": "bezier",
              "x1": 0.33,
              "y1": 1,
              "x2": 0.68,
              "y2": 1
            },
            "prm": {
              "dist": 3.6,
              "dir": "right",
              "fade": 0
            }
          },
          "out": {
            "preset": "cut",
            "dur": 0.02,
            "stag": 0,
            "order": "forward",
            "ease": {
              "type": "linear"
            },
            "prm": {}
          },
          "idle": {
            "type": "none"
          },
          "box": {
            "on": 0,
            "color": "#ffffff",
            "text": "#0b0b0b",
            "padX": 0.22,
            "padY": 0.1,
            "radius": 0,
            "alpha": 1,
            "inAnim": "grow",
            "dur": 0.3,
            "outAnim": "right",
            "odur": 0.26
          },
          "echo": {
            "n": 0,
            "gap": 1,
            "mode": "outline",
            "width": 2,
            "alpha": 0.9,
            "fall": 0.75,
            "stag": 0.05
          },
          "quick": null,
          "link": 1,
          "mdur": 0.22,
          "mease": {
            "type": "bezier",
            "x1": 0.05,
            "y1": 0.85,
            "x2": 0.1,
            "y2": 1
          },
          "part": {
            "on": 0,
            "text": "",
            "hollowIn": 0,
            "delay": 0,
            "in": {
              "preset": "drop",
              "dur": 0.45,
              "stag": 0,
              "order": "forward",
              "ease": {
                "type": "bezier",
                "x1": 0.05,
                "y1": 0.85,
                "x2": 0.1,
                "y2": 1
              },
              "prm": {
                "dist": 0.8,
                "rot": 0,
                "fade": 0
              }
            }
          },
          "hit": {
            "on": 0,
            "mode": "y",
            "target": "all",
            "at": 0.5,
            "dur": 0.25,
            "amp": 10,
            "n": 1,
            "origin": "self"
          },
          "swap": {
            "on": 0,
            "color": "",
            "cd": 0.35,
            "rd": 0.45,
            "pad": 0.04
          }
        },
        {
          "id": "h4rn2ji",
          "text": "{0.7}디자이너\n고주완\n{0.7}입니다.",
          "unit": "char",
          "anchor": "after",
          "gap": 0,
          "life": 1,
          "seed": 10,
          "st": {
            "size": 168.5,
            "track": -0.01,
            "lh": 1,
            "align": "left",
            "x": 0.038,
            "y": 0.5528,
            "upper": 0,
            "color": "#f5f0e1",
            "stroke": 0,
            "strokeColor": "#000000",
            "shadow": {
              "on": 0,
              "blur": 0,
              "alpha": 0,
              "oy": 0,
              "ox": 0,
              "color": "#000000"
            }
          },
          "in": {
            "preset": "mask",
            "dur": 0.2,
            "stag": 0,
            "order": "forward",
            "ease": {
              "type": "bezier",
              "x1": 0.035,
              "y1": 1.469,
              "x2": 0.1,
              "y2": 1
            },
            "prm": {
              "dist": 1,
              "dir": "down"
            }
          },
          "out": {
            "preset": "none",
            "dur": 0.3,
            "stag": 0,
            "order": "forward",
            "ease": {
              "type": "linear"
            },
            "prm": {}
          },
          "idle": {
            "type": "none"
          },
          "box": {
            "on": 0,
            "color": "#ffffff",
            "text": "#0b0b0b",
            "padX": 0.22,
            "padY": 0.1,
            "radius": 0,
            "alpha": 1,
            "inAnim": "grow",
            "dur": 0.3,
            "outAnim": "right",
            "odur": 0.26
          },
          "echo": {
            "n": 0,
            "gap": 1,
            "mode": "outline",
            "width": 2,
            "alpha": 0.9,
            "fall": 0.75,
            "stag": 0.05
          },
          "quick": null,
          "link": 1,
          "mdur": 0.5,
          "mease": {
            "type": "bezier",
            "x1": 0.05,
            "y1": 0.85,
            "x2": 0.1,
            "y2": 1
          },
          "ndelay": 0.1,
          "part": {
            "on": 0,
            "text": "",
            "hollowIn": 0,
            "delay": 0,
            "in": {
              "preset": "drop",
              "dur": 0.45,
              "stag": 0,
              "order": "forward",
              "ease": {
                "type": "bezier",
                "x1": 0.05,
                "y1": 0.85,
                "x2": 0.1,
                "y2": 1
              },
              "prm": {
                "dist": 0.8,
                "rot": 0,
                "fade": 0
              }
            }
          },
          "hit": {
            "on": 0,
            "mode": "y",
            "target": "all",
            "at": 0.5,
            "dur": 0.25,
            "amp": 10,
            "n": 1,
            "origin": "self"
          },
          "swap": {
            "on": 0,
            "color": "",
            "cd": 0.35,
            "rd": 0.45,
            "pad": 0.04
          }
        }
      ],
      "oy": -118,
      "gscale": 1.4,
      "ox": -30
    },
    "hint": "스크롤 하여 더보기",
    "hintFs": 15,
    "hintY": 43,
    "arrowEase": "inOutBack",
    "arrowDur": 0.5,
    "arrowAmp": 5,
    "poster": null,
    "snapT": 0,
    "ktAlign": "left",
    "ktX": 0,
    "ktY": 0,
    "ktScale": 1,
    "snapDur": 0.5,
    "vscale": 1,
    "vdx": 0,
    "vdy": 0,
    "vfit": "cover",
    "feather": 0,
    "fT": 13,
    "fB": 12,
    "full": 1,
    "fR": 0,
    "snapAll": 1,
    "upMode": "cur",
    "snapAllUp": 0,
    "snapSoft": 0,
    "snapCool": 0.7
  },
  "works": {
    "title": "이런 프로젝트를\n만들었습니다",
    "sub": "",
    "pdf": {
      "label": "포트폴리오. PDF",
      "file": "assets/Portfolio_Summary_고주완.pdf",
      "name": "Portfolio_UI_고주완.pdf"
    },
    "layout": "stretch",
    "cols": 4,
    "cardW": 232,
    "ratio": 1.25,
    "gapX": 23,
    "gapY": 66,
    "radius": 10,
    "ovH": 55,
    "ovColor": "#000000",
    "ovAlpha": 1,
    "ovPad": 18,
    "titleFs": 17,
    "roleFs": 13,
    "badge": {
      "size": 28,
      "top": -16,
      "right": -12,
      "bg": "#1b1b1d",
      "fg": "#f5f0e1",
      "line": "#f5f0e1",
      "bw": 1.5,
      "r": 4.5,
      "plateOn": 1,
      "plate": "#000000",
      "plateA": 0.85,
      "px": 3,
      "py": 3,
      "color": "#f5f0e1",
      "gap": 2.5,
      "backColor": "#d7d2c1",
      "off": 6,
      "numScale": 0.74,
      "numDy": 0.5,
      "sPlateA": 0.98,
      "sPad": 9,
      "sPlateR": 9.5,
      "shadow": 0,
      "sPlateColor": "#0d0d0e",
      "cut": 1
    },
    "items": [
      {
        "id": "z2sct66",
        "title": "쿵쿵 버스터즈",
        "role": "UI/UX 전반, 연출, 라이브서비스",
        "image": "assets/Title-1.png",
        "crop": {
          "x": 50,
          "y": 59.51,
          "z": 1
        },
        "projects": [
          {
            "id": "0dxxedg",
            "label": "1.Design \nRefactoring",
            "zip": "projects/work1-1/",
            "slug": "work1-1"
          },
          {
            "id": "qtd0un1",
            "label": "2.Out-Game \nSystem",
            "zip": "projects/work1-2/",
            "slug": "work1-2"
          },
          {
            "id": "qb264ym",
            "label": "3.Promotion",
            "zip": "projects/work1-3/",
            "slug": "work1-3"
          }
        ]
      },
      {
        "id": "dnzncy1",
        "title": "마대자 : 로그라이크 RPG",
        "role": "UI/UX 전반, 연출, 라이브서비스",
        "image": "assets/타이틀화면.png",
        "crop": {
          "x": 50,
          "y": 50,
          "z": 1.06
        },
        "projects": [
          {
            "id": "4fb68od",
            "label": "1.OutGame",
            "zip": "projects/work2-1/",
            "slug": "work2-1"
          },
          {
            "id": "qa543bf",
            "label": "2.Ingame",
            "zip": "projects/work2-2/",
            "slug": "work2-2"
          },
          {
            "id": "7plgbim",
            "label": "3.VFX",
            "zip": "projects/work2-3/",
            "slug": "work2-3"
          }
        ]
      },
      {
        "id": "9h07wi0",
        "title": "ZEROFIRE",
        "role": "-UI/UX",
        "image": "assets/Cover.png",
        "crop": {
          "x": 50,
          "y": 50,
          "z": 1
        },
        "projects": [
          {
            "id": "nsrdzk6",
            "label": "",
            "zip": "projects/work3/",
            "slug": "work3"
          }
        ]
      },
      {
        "id": "4a22y10",
        "title": "HORIZON WALKER",
        "role": "-UI/UX\n-라이브 서비스",
        "image": "assets/타이틀테스트.png",
        "crop": {
          "x": 50,
          "y": 50,
          "z": 1
        },
        "projects": [
          {
            "id": "aomsqg1",
            "label": "",
            "zip": "projects/work4/",
            "slug": "work4"
          }
        ]
      },
      {
        "id": "b83mr28",
        "title": "나는 오리",
        "role": "-2D 그래픽 전담",
        "image": "assets/1.png",
        "crop": {
          "x": 1.6,
          "y": 38.41,
          "z": 1
        },
        "projects": [
          {
            "id": "v8vh1ka",
            "label": "",
            "zip": "projects/work5/",
            "slug": "work5"
          }
        ]
      },
      {
        "id": "z9skp5c",
        "title": "SIDE TAB",
        "role": "-2D 그래픽 전담",
        "image": "assets/2.png",
        "crop": {
          "x": 50,
          "y": 50,
          "z": 1
        },
        "projects": [
          {
            "id": "9xojyga",
            "label": "",
            "zip": "projects/work6/",
            "slug": "work6"
          }
        ]
      },
      {
        "id": "bl1euvi",
        "title": "ABLE PANG",
        "role": "-2D 그래픽 전담",
        "image": "assets/3.png",
        "crop": {
          "x": 50.93,
          "y": 40.9,
          "z": 1
        },
        "projects": [
          {
            "id": "et33pie",
            "label": "",
            "zip": "projects/work7/",
            "slug": "work7"
          }
        ]
      },
      {
        "id": "w83ddzg",
        "title": "FANTASY TALES",
        "role": "-UI/UX 리팩토링",
        "image": "assets/4.png",
        "crop": {
          "x": 50.08,
          "y": 45.28,
          "z": 1
        },
        "projects": [
          {
            "id": "v8b9qwl",
            "label": "",
            "zip": "projects/work8/",
            "slug": "work8"
          }
        ]
      }
    ]
  },
  "timeline": {
    "title": "저의 성장 과정,\n지금도 진행중입니다.",
    "sub": "총경력 - {career}",
    "careerExtra": 5,
    "pdf": {
      "label": "이력서. PDF",
      "file": "assets/CV_UI_고주완.pdf",
      "name": "CV_UI_고주완.pdf"
    },
    "pxy": 660,
    "cardH": 218,
    "radius": 10,
    "maxW": 436,
    "repGap": 10,
    "minW": 118,
    "rowGap": 0,
    "gapX": 14,
    "ciH": 50,
    "ciW": 88,
    "ciBg": "#ffffff",
    "headGap": 12,
    "dateFs": 12,
    "lineFs": 15,
    "axisGap": 10,
    "axisColor": "#8d8a82",
    "lineW": 2,
    "twY": 2,
    "twH": 2,
    "twM": 2,
    "yearAlign": "center",
    "yearGap": 19,
    "tickY": 30,
    "tickH": 30,
    "tickM": 12,
    "monthTicks": 1,
    "yearFs": 51,
    "cursor": "assets/cursor.png",
    "curX": 26,
    "curY": 13,
    "elastic": 0.12,
    "decel": 0.94,
    "items": [
      {
        "id": "qjene4s",
        "company": "(주) 페이즈포",
        "ci": "assets/CI_Splash_Phase4.png",
        "from": "2026-05",
        "to": "2026-11",
        "label": "26.05 ~ 26.11",
        "title": "쿵쿵 버스터즈",
        "lines": "- UI/UX 전반\n- 연출\n- 라이브서비스",
        "image": "assets/GraphicImage.png",
        "crop": {
          "x": 50,
          "y": 50,
          "z": 1
        },
        "link": "z2sct66"
      },
      {
        "id": "cbnm9bf",
        "company": "(주) 라이언 게임즈",
        "ci": "assets/라이언게임즈.png",
        "from": "2025-08",
        "to": "2025-12",
        "label": "25.08 ~ 25.12",
        "title": "ZEROFIRE",
        "lines": "- UI/UX 전반",
        "image": "assets/Cover-2.png",
        "crop": {
          "x": 50,
          "y": 50,
          "z": 1
        },
        "link": "9h07wi0"
      },
      {
        "id": "69s82cd",
        "company": "(주) 젠틀매니악",
        "ci": "assets/젠틀매니악.png",
        "from": "2024-01",
        "to": "2025-06",
        "label": "24.01 ~ 25.06",
        "title": "호라이즌 워커",
        "lines": "- UI/UX\n- 라이브서비스",
        "image": "assets/타이틀테스트-2.png",
        "crop": {
          "x": 50,
          "y": 50,
          "z": 1
        },
        "link": "4a22y10"
      },
      {
        "id": "u67r8kq",
        "company": "(주) 젠틀매니악",
        "ci": "assets/젠틀매니악-2.png",
        "from": "2022-12",
        "to": "2024-01",
        "label": "22.12 ~ 24.01",
        "title": "마대자",
        "lines": "- UI/UX 전반\n- 연출\n- 라이브서비스",
        "image": "assets/타이틀화면-2.png",
        "crop": {
          "x": 50,
          "y": 26.13,
          "z": 1
        },
        "link": "dnzncy1"
      },
      {
        "id": "aff5uot",
        "company": "(주) 에이블엑스",
        "ci": "assets/에이블엑스.png",
        "from": "2022.05",
        "to": "2022.08",
        "label": "22.05 ~ 22.08",
        "title": "나는오리",
        "lines": "-2D 그래픽 전담",
        "image": "assets/1-2.png",
        "crop": {
          "x": 50,
          "y": 50,
          "z": 1
        },
        "link": "b83mr28"
      },
      {
        "id": "ok0jx9k",
        "company": "(주) 에이블엑스",
        "ci": "assets/에이블엑스-2.png",
        "from": "2022.02",
        "to": "2022.05",
        "label": "22.02 ~ 22.05",
        "title": "Side Tab",
        "lines": "-2D 그래픽 전담",
        "image": "assets/2-2.png",
        "crop": {
          "x": 50,
          "y": 50,
          "z": 1
        },
        "link": "z9skp5c"
      },
      {
        "id": "r600hfc",
        "company": "(주) 에이블엑스",
        "ci": "assets/에이블엑스-3.png",
        "from": "2021.06",
        "to": "2021.12",
        "label": "21.06 ~ 21.12",
        "title": "에이블팡",
        "lines": "-2D그래픽 전담",
        "image": "assets/3-2.png",
        "crop": {
          "x": 59,
          "y": 38.5,
          "z": 1.26
        },
        "link": "bl1euvi"
      },
      {
        "id": "2mebi4l",
        "company": "(주) 캡틴스",
        "ci": "assets/캡틴스.png",
        "from": "2020.06 ",
        "to": "2021.01",
        "label": "20.06 ~ 21.01",
        "title": "프로젝트",
        "lines": "- UI/UX\n- 기획 보조, 테스트\n- 문서 관리",
        "image": "assets/4-2.png",
        "crop": {
          "x": 47,
          "y": 23,
          "z": 1.44
        },
        "link": "w83ddzg"
      }
    ],
    "autoFast": 1.7,
    "autoSlow": 17,
    "autoHold": 1.5,
    "autoBlur": 10,
    "autoResume": 0,
    "ciNameFs": 16,
    "ciDimA": 0.77,
    "autoBlurK": 0.19,
    "ciPx": 18
  },
  "about": {
    "title": "디자인은 '껍데기' 입니다.\n껍데기의 역할에 충실합니다.",
    "body": "UI/UX 디자인은 게임이 가지고 있는 아이덴티티와 가치를 유저에게 온전히\n보여주는 것이 첫번째고, 유저가 문제없이 정보를 온전히 \n받아야 하는데 두번째 목적이 있습니다. 저는 그 역할과 책임을 위하여 \n팀원들을 이해하며 소통하고, 조율하는데 최선을 다하고 있습니다.",
    "bodyFs": 24,
    "titleFs": 46,
    "btn": {
      "label": "협업 문서 보기 >",
      "fs": 19.5,
      "h": 61,
      "px": 35,
      "r": 999,
      "gap": 30,
      "url": "https://app.notion.com/p/4a49a906bba7446597f364bc3a63d6bb?v=6d9fa3805c2d423392aa80718e076107&source=copy_link",
      "arrow": 0
    },
    "bodyColor": "#b6b2aa"
  },
  "cursor": {
    "on": 1,
    "size": 45,
    "fill": "#f5f0e1",
    "stroke": "#000000",
    "sw": 12,
    "round": 1.5,
    "blend": "normal",
    "morph": 1,
    "mmode": "direct",
    "dur": 0.25,
    "circle": 1,
    "split": 0.69,
    "follow": 0,
    "press": 0.82,
    "handleAll": 1
  },
  "merge": {
    "on": 1,
    "pos": "bottom",
    "gap": 117,
    "hideTitle": 0
  },
  "fonts": {
    "aboutBody": "p5",
    "aboutTitle": "p3",
    "pill": "p5",
    "tip": "p5",
    "ciName": "p5",
    "popTabs": "p9",
    "copyTip": "p5",
    "contact": "p5"
  },
  "order": [
    "works",
    "timeline",
    "tools",
    "about",
    "contact"
  ],
  "hidden": {},
  "secs": {
    "works": {
      "pb": 400
    },
    "timeline": {
      "pb": 400,
      "pt": 95,
      "invert": 0,
      "bgA": 0,
      "plate": 0,
      "plPad": 0
    },
    "about": {
      "plate": 1,
      "bg": "#19191a",
      "bgA": 1,
      "plPad": 51,
      "plR": 14,
      "pb": 400,
      "pt": 53,
      "minH": 0,
      "invert": 0,
      "inX": 0
    },
    "tools": {
      "pt": 95,
      "pb": 0
    },
    "contact": {
      "invert": 1,
      "pt": 94,
      "pb": 140,
      "minH": 0,
      "plate": 0,
      "invBg": "#dcd7c6",
      "invFg": "#161618",
      "vAlign": "top"
    }
  },
  "reveal": {
    "on": 1,
    "works": 1,
    "tools": 1,
    "chip": 1,
    "dist": 40,
    "dur": 0.25,
    "stagger": 0.09,
    "ease": "outBack",
    "offset": 12
  },
  "tools": {
    "hovOn": 1,
    "hovScale": 1.15,
    "hovRot": 8,
    "hovDur": 0.35,
    "hovEase": "outBack",
    "title": "아는 것이 힘이다!\n라는 생각으로 배웁니다.",
    "chips": [
      {
        "id": "all",
        "label": "전체"
      },
      {
        "id": "design",
        "label": "제작"
      },
      {
        "id": "6tnvw4i",
        "label": "구상"
      },
      {
        "id": "promo",
        "label": "프로모션"
      },
      {
        "id": "collab",
        "label": "협업"
      },
      {
        "id": "study",
        "label": "공부중"
      }
    ],
    "items": [
      {
        "id": "eayzf39",
        "name": "Unity 3D",
        "desc": "레이아웃 구성, 연출,\n시안제작 등",
        "icon": "assets/Unity.png",
        "cats": [
          "design",
          "idea",
          "promo",
          "study",
          "6tnvw4i"
        ]
      },
      {
        "id": "03xw19p",
        "name": "Adobe Illustrator",
        "desc": "아이콘, 로고, 벡터 작업",
        "icon": "assets/Ai.png",
        "cats": [
          "design",
          "idea",
          "6tnvw4i"
        ]
      },
      {
        "id": "95cc5wl",
        "name": "Adobe Photoshop",
        "desc": "UI 리소스, 합성, 보정 등",
        "icon": "assets/PS.png",
        "cats": [
          "design",
          "promo",
          "6tnvw4i"
        ]
      },
      {
        "id": "a620290",
        "name": "손 노트",
        "desc": "디자인 와이어프레임, 일정 관리, 회의 기록등 ",
        "icon": "assets/note.png",
        "cats": [
          "idea",
          "promo",
          "6tnvw4i"
        ]
      },
      {
        "id": "31mguw7",
        "name": "Git",
        "desc": "버전 관리 및 협업",
        "icon": "assets/Git.png",
        "cats": [
          "collab"
        ]
      },
      {
        "id": "m6uutly",
        "name": "Notion",
        "desc": "문서 제작 및 관리",
        "icon": "assets/Notion.png",
        "cats": [
          "collab"
        ]
      },
      {
        "id": "ps05q2w",
        "name": "Chat GPT",
        "desc": "이미지, 텍스트 생성 및 이슈 추적 등",
        "icon": "assets/GPT.png",
        "cats": [
          "idea",
          "design",
          "6tnvw4i"
        ]
      },
      {
        "id": "fuivgq4",
        "name": "Claude",
        "desc": "아티팩트 제작, 레퍼런스 조사, 디자인 구상 정리 등",
        "icon": "assets/Claude.png",
        "cats": [
          "design",
          "idea",
          "6tnvw4i"
        ]
      },
      {
        "id": "61ev65m",
        "name": "Davinci Resolve",
        "desc": "영상 편집",
        "icon": "assets/Davinci.png",
        "cats": [
          "promo"
        ]
      },
      {
        "id": "n6svkca",
        "name": "Figma",
        "desc": "와이어프레임, 프로토타이핑 등",
        "icon": "assets/Figma.png",
        "cats": [
          "study",
          "idea"
        ]
      },
      {
        "id": "z2b0dqz",
        "name": "Linear",
        "desc": "협업, 문서 관리",
        "icon": "assets/Leaner.png",
        "cats": [
          "study"
        ]
      },
      {
        "id": "sy7mnyl",
        "name": "PureRef",
        "desc": "레퍼런스 관리",
        "icon": "assets/PureRef.png",
        "cats": [
          "idea",
          "6tnvw4i"
        ]
      }
    ],
    "size": 88,
    "gap": 34,
    "radius": 22,
    "chipGap": 14,
    "chipBelow": 24,
    "layout": "cols",
    "cols": 7,
    "gapX": 25,
    "gapY": 40
  },
  "contact": {
    "title": "연락주세요!\n읽어주셔서 감사합니다.",
    "rows": [
      {
        "icon": "mail",
        "text": "rhwndhks3@gmail.com",
        "copy": 1
      },
      {
        "icon": "phone",
        "text": "010-2537-3049",
        "copy": 1
      }
    ],
    "fs": 26,
    "textW": 396,
    "copyLabel": "복사",
    "copiedMsg": "복사했어요",
    "tipFs": 22,
    "tipPx": 15,
    "tipGap": 27,
    "tipOut": 0.2,
    "tipRise": 18,
    "tipDur": 1.05,
    "tipR": 20,
    "tipPy": 9
  },
  "footer": {
    "on": 1,
    "text": "© {year} 고주완. All rights reserved.",
    "topLabel": "맨 위로",
    "fs": 14,
    "textA": 0.62,
    "lineA": 0.16,
    "pt": 28,
    "pb": 40
  },
  "popup": {
    "w": 1072,
    "top": 68,
    "dim": 0.95,
    "radius": 19,
    "xImg": "assets/그룹-117.png",
    "xSize": 39,
    "xGap": 40,
    "xHover": 1.06,
    "xRot": 0,
    "tabFs": 23,
    "tabGap": 50,
    "tabX": -54,
    "tabY": 166,
    "tabSide": "left",
    "openDur": 0.55,
    "openEase": "hardOut",
    "tabStagger": 0.09,
    "ulW": 3,
    "ulDur": 0.25,
    "ulOff": 5.5,
    "pn": {
      "fs": 28,
      "r": 34,
      "gap": 60,
      "subFs": 20,
      "fontSub": "p5",
      "fontTitle": "p9",
      "inX": 38,
      "next": "다음 >",
      "prev": "< 이전",
      "areaBg": "#000000"
    }
  },
  "bg": {
    "on": 0,
    "mode": "code",
    "images": [],
    "mixPng": 0.5,
    "seed": 3,
    "perVisit": 0,
    "density": 6,
    "min": 180,
    "max": 520,
    "amin": 0.04,
    "amax": 0.14,
    "rotMax": 180,
    "flip": 1,
    "flipY": 0,
    "squash": 0,
    "bmin": 1,
    "bmax": 1,
    "cmin": 1,
    "cmax": 1,
    "blur": 0,
    "blend": "screen"
  }
};
