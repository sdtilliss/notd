/* No TDs Pool 2026 — source of truth for the site.
 * Sourced from the "No TDs Pool 2026" Google Sheet.
 * To update TD counts, edit the `td` values below (or have a script rewrite this file).
 */
const POOL = {
  season: 2026,
  updated: "2026-12-31",
  buyIn: { base: 20, perTd: 10 },
  rules: [
    "Buy in for everyone: $20 base + $10 per TD scored.",
    "Winner take all.",
    "All drafted players MUST be on the week 1 53-man roster for their respective NFL teams. IR, PUP, NFI, practice squad, and commissioner exempt list players do NOT count as eligible.",
    "No substitutions or roster changes throughout the season for any reason. If your guy gets cut, injured, or sent to the practice squad, you benefit.",
    "Cumulative scoring: the team with the LEAST total accumulated TDs throughout the 2026 regular season (weeks 1–18) wins.",
    "Any and all ties are settled with even pot splits instead of tiebreaks to determine a sole winner.",
    "Passing TDs thrown by RB/WR/TE count as TDs and are penalized as such.",
    "Kick/punt return TDs count the same as offensive TDs and are penalized as such. So do any miscellaneous TDs, such as landing on a fumble in the end zone."
  ],
  slots: ["RB", "RB", "WR", "WR", "TE", "TE", "Flex", "Flex"],
  teams: [
    { owner: "Brett", roster: [
      { slot: "RB",   name: "Dylan Laube",        id: "00-0039407", td: 2 },
      { slot: "RB",   name: "Rasheen Ali",        id: "00-0039796", td: 0 },
      { slot: "WR",   name: "Brycen Tremayne",   id: "00-0038840", td: 0 },
      { slot: "WR",   name: "Chris Blair",        id: "00-0036463", td: 0 },
      { slot: "TE",   name: "Nick Kallerup",      id: "00-0040058", td: 0 }, // wk1: inactive scratch, on the 53 — ruled eligible
      { slot: "TE",   name: "Gavin Bartholomew",  id: "00-0040215", td: 1 },
      { slot: "Flex", name: "Camden Brown",       id: "00-0040930", td: 0 },
      { slot: "Flex", name: "Ian Thomas",         id: "00-0034365", td: 2 }
    ]},
    { owner: "Schneck", roster: [
      { slot: "RB",   name: "Julius Chestnut",       id: "00-0037594", td: 0 },
      { slot: "RB",   name: "Roschon Johnson",       id: "00-0039021", td: 1 },
      { slot: "WR",   name: "Simi Fehoko",           id: "00-0036646", td: 1 },
      { slot: "WR",   name: "J Michael Sturdivant",  id: "00-0040948", td: 1 },
      { slot: "TE",   name: "Bauer Sharp",           id: "00-0041094", td: 0 },
      { slot: "TE",   name: "Hunter Long",           id: "00-0037004", td: 0 },
      { slot: "Flex", name: "Dallen Bentley",        id: "00-0041133", td: 0 },
      { slot: "Flex", name: "Ko Kieft",              id: "00-0037311", td: 0 }
    ]},
    { owner: "Tilly", roster: [
      { slot: "RB",   name: "Ameer Abdullah",    id: "00-0032104", td: 1 },
      { slot: "RB",   name: "Ronnie Rivers",     id: "00-0037557", td: 0 },
      { slot: "WR",   name: "Dohnte Meyers",     id: "00-0040785", td: 1 },
      { slot: "WR",   name: "CJ Williams",       id: "00-0041106", td: 0 },
      { slot: "TE",   name: "Feleipe Franks",    id: "00-0036825", td: 0 },
      { slot: "TE",   name: "Mark Redman",       id: "00-0040598", td: 0 },
      { slot: "Flex", name: "Thomas Fidone II",  id: "00-0040225", td: 0 },
      { slot: "Flex", name: "Brevin Jordan",     id: "00-0036556", td: 0 }
    ]},
    { owner: "Mitch", roster: [
      { slot: "RB",   name: "Kene Nwangwu",     id: "00-0036842", td: 0 },
      { slot: "RB",   name: "Audric Estime",    id: "00-0039373", td: 6 },
      { slot: "WR",   name: "Laquon Treadwell", id: "00-0032951", td: 1 },
      { slot: "WR",   name: "Arian Smith",      id: "00-0040582", td: 0 },
      { slot: "TE",   name: "Colson Yankoff",  id: "00-0039686", td: 0 },
      { slot: "TE",   name: "Quintin Morris",   id: "00-0036590", td: 0 },
      { slot: "Flex", name: "Seydou Traore",    id: "00-0041579", td: 0 },
      { slot: "Flex", name: "Charlie Woerner",  id: "00-0036429", td: 1 }
    ]},
    { owner: "Desch", roster: [
      { slot: "RB",   name: "Corey Kiner",      id: "00-0040556", td: 1 },
      { slot: "RB",   name: "Will Shipley",     id: "00-0039746", td: 1 },
      { slot: "WR",   name: "Darius Cooper",    id: "00-0040024", td: 5 },
      { slot: "WR",   name: "Ashton Dulin",     id: "00-0035021", td: 1 },
      { slot: "TE",   name: "Jake Briningstool", id: "00-0040081", td: 0 },
      { slot: "TE",   name: "Jackson Meeks",    id: "00-0040390", td: 0 },
      { slot: "Flex", name: "Ben Yurosek",      id: "00-0040509", td: 0 }, // drafted the day before he hit IR — ruled legal
      { slot: "Flex", name: "EJ Jenkins",       id: "00-0038498", td: 0 }
    ]},
    { owner: "Lec", roster: [
      { slot: "RB",   name: "Raheim Sanders", id: "00-0040466", td: 3 },
      { slot: "RB",   name: "Tyler Badie",    id: "00-0037085", td: 0 },
      { slot: "WR",   name: "Ryan Miller",    id: "00-0038824", td: 1 },
      { slot: "WR",   name: "Jared Wayne",    id: "00-0038728", td: 0 },
      { slot: "TE",   name: "Tanner Arkin",   id: "00-0041314", td: 0 },
      { slot: "TE",   name: "Carsen Ryan",    id: "00-0041131", td: 0 },
      { slot: "Flex", name: "Josh Cameron",   id: "00-0041100", td: 3 },
      { slot: "Flex", name: "Jalen Brooks",   id: "00-0038640", td: 0 }
    ]},
    { owner: "Seth", roster: [
      { slot: "RB",   name: "Eli Heidenreich", id: "00-0041490", td: 0 },
      { slot: "RB",   name: "Devin Singletary", id: "00-0035250", td: 3 },
      { slot: "WR",   name: "CJ Daniels",      id: "00-0041399", td: 0 },
      { slot: "WR",   name: "Reggie Virgil",   id: "00-0041070", td: 3 },
      { slot: "TE",   name: "Keleki Latu",     id: "00-0040363", td: 1 },
      { slot: "TE",   name: "Jack Endries",    id: "00-0041116", td: 1 },
      { slot: "Flex", name: "Josh Cuevas",     id: "00-0040887", td: 3 },
      { slot: "Flex", name: "Jeremy Ruckert",  id: "00-0037805", td: 1 }
    ]},
    { owner: "Jarett", roster: [
      { slot: "RB",   name: "Jacob Saylors", id: "00-0038896", td: 0 },
      { slot: "RB",   name: "DJ Giddens",    id: "00-0040179", td: 0 },
      { slot: "WR",   name: "Nikko Remigio", id: "00-0038519", td: 0 },
      { slot: "WR",   name: "Derius Davis",  id: "00-0038573", td: 2 },
      { slot: "TE",   name: "Jelani Woods",  id: "00-0037755", td: 0 },
      { slot: "TE",   name: "Justin Joly",   id: "00-0041077", td: 0 },
      { slot: "Flex", name: "Marlin Klein",  id: "00-0041472", td: 2 },
      { slot: "Flex", name: "Cade Stover",   id: "00-0039359", td: 0 }
    ]},
    { owner: "Shaps", roster: [
      { slot: "RB",   name: "Sione Vaki",              id: "00-0039364", td: 0 },
      { slot: "RB",   name: "Tahj Brooks",             id: "00-0040208", td: 0 },
      { slot: "WR",   name: "LaJohntay Wester",        id: "00-0040075", td: 0 },
      { slot: "WR",   name: "Dareke Young",            id: "00-0037093", td: 0 },
      { slot: "TE",   name: "Chris Manhertz",          id: "00-0031484", td: 0 },
      { slot: "TE",   name: "David Martin-Robinson",   id: "00-0039648", td: 0 },
      { slot: "Flex", name: "Kaden Wetjen",            id: "00-0041397", td: 0 },
      { slot: "Flex", name: "Jared Wiley",             id: "00-0039824", td: 0 }
    ]}
  ]
};

// --- BEGIN SYNC (rewritten by scripts/sync.py; do not hand-edit) ---
POOL.sync = {
  "source": "nflverse play_by_play_2026",
  "ran": "2026-12-31T17:45:44+00:00",
  "throughWeek": 16,
  "events": [
    {
      "week": 1,
      "game": "2026_01_CLE_JAX",
      "team": "JAX",
      "qtr": "1",
      "desc": "(1:47) 16-T.Lawrence pass short middle to 19-J.Cameron for 4 yards, TOUCHDOWN.",
      "id": "00-0041100",
      "kind": "pass"
    },
    {
      "week": 1,
      "game": "2026_01_DAL_NYG",
      "team": "NYG",
      "qtr": "4",
      "desc": "(7:31) (Shotgun) 6-J.Dart pass short left to 26-D.Singletary for 9 yards, TOUCHDOWN.",
      "id": "00-0035250",
      "kind": "pass"
    },
    {
      "week": 2,
      "game": "2026_02_MIA_SF",
      "team": "MIA",
      "qtr": "4",
      "desc": "(2:41) (Shotgun) 2-M.Willis pass deep right to 84-R.Miller for 77 yards, TOUCHDOWN.",
      "id": "00-0038824",
      "kind": "pass"
    },
    {
      "week": 2,
      "game": "2026_02_PHI_TEN",
      "team": "PHI",
      "qtr": "4",
      "desc": "(:14) (Shotgun) 1-J.Hurts pass short middle to 80-D.Cooper for 3 yards, TOUCHDOWN.",
      "id": "00-0040024",
      "kind": "pass"
    },
    {
      "week": 3,
      "game": "2026_03_NE_JAX",
      "team": "JAX",
      "qtr": "2",
      "desc": "(13:30) (Shotgun) 16-T.Lawrence pass short middle to 19-J.Cameron for 12 yards, TOUCHDOWN.",
      "id": "00-0041100",
      "kind": "pass"
    },
    {
      "week": 3,
      "game": "2026_03_NYJ_DET",
      "team": "NYJ",
      "qtr": "4",
      "desc": "(11:21) 7-G.Smith pass short middle to 89-J.Ruckert for 4 yards, TOUCHDOWN.",
      "id": "00-0037805",
      "kind": "pass"
    },
    {
      "week": 4,
      "game": "2026_04_KC_LV",
      "team": "LV",
      "qtr": "1",
      "desc": "(8:18) 8-K.Cousins pass deep left to 80-I.Thomas for 27 yards, TOUCHDOWN.",
      "id": "00-0034365",
      "kind": "pass"
    },
    {
      "week": 4,
      "game": "2026_04_LA_PHI",
      "team": "PHI",
      "qtr": "2",
      "desc": "(5:51) (Shotgun) 1-J.Hurts pass deep right to 80-D.Cooper for 18 yards, TOUCHDOWN.",
      "id": "00-0040024",
      "kind": "pass"
    },
    {
      "week": 4,
      "game": "2026_04_LA_PHI",
      "team": "PHI",
      "qtr": "2",
      "desc": "(:09) (Shotgun) 1-J.Hurts pass short middle to 80-D.Cooper for 10 yards, TOUCHDOWN. Penalty on LA-22-T.McDuffie, Illegal Contact, declined.",
      "id": "00-0040024",
      "kind": "pass"
    },
    {
      "week": 5,
      "game": "2026_05_LV_NE",
      "team": "LV",
      "qtr": "4",
      "desc": "(10:54) (Shotgun) 23-D.Laube right tackle for 2 yards, TOUCHDOWN. NE-94-C.Durden was injured during the play. Penalty on NE-99-Da.Jones, Def",
      "id": "00-0039407",
      "kind": "rush"
    },
    {
      "week": 5,
      "game": "2026_05_PHI_JAX",
      "team": "PHI",
      "qtr": "2",
      "desc": "(8:49) 28-W.Shipley up the middle for 2 yards, TOUCHDOWN.",
      "id": "00-0039746",
      "kind": "rush"
    },
    {
      "week": 5,
      "game": "2026_05_PHI_JAX",
      "team": "PHI",
      "qtr": "2",
      "desc": "(5:41) (Shotgun) 1-J.Hurts pass deep right to 80-D.Cooper for 62 yards, TOUCHDOWN.",
      "id": "00-0040024",
      "kind": "pass"
    },
    {
      "week": 6,
      "game": "2026_06_BAL_CLE",
      "team": "BAL",
      "qtr": "1",
      "desc": "(8:14) 5-T.Huntley pass short middle to 85-J.Cuevas for 2 yards, TOUCHDOWN [53-C.Williams].",
      "id": "00-0040887",
      "kind": "pass"
    },
    {
      "week": 6,
      "game": "2026_06_BAL_CLE",
      "team": "CLE",
      "qtr": "4",
      "desc": "(8:37) 36-A.Estime right guard for 2 yards, TOUCHDOWN.",
      "id": "00-0039373",
      "kind": "rush"
    },
    {
      "week": 6,
      "game": "2026_06_CHI_ATL",
      "team": "CHI",
      "qtr": "3",
      "desc": "(1:54) 23-R.Johnson right guard for 4 yards, TOUCHDOWN.",
      "id": "00-0039021",
      "kind": "rush"
    },
    {
      "week": 7,
      "game": "2026_07_NYG_HOU",
      "team": "NYG",
      "qtr": "5",
      "desc": "(7:33) (Shotgun) 26-D.Singletary up the middle for 30 yards, TOUCHDOWN.",
      "id": "00-0035250",
      "kind": "rush"
    },
    {
      "week": 8,
      "game": "2026_08_LV_NYJ",
      "team": "LV",
      "qtr": "2",
      "desc": "14-A.McNamara kicks 60 yards from NYJ 35 to LV 5. 23-D.Laube for 95 yards, TOUCHDOWN.",
      "id": "00-0039407",
      "kind": "return"
    },
    {
      "week": 8,
      "game": "2026_08_TEN_CIN",
      "team": "CIN",
      "qtr": "2",
      "desc": "(:24) 9-J.Burrow pass short left to 84-J.Endries for 1 yard, TOUCHDOWN.",
      "id": "00-0041116",
      "kind": "pass"
    },
    {
      "week": 9,
      "game": "2026_09_BUF_MIN",
      "team": "BUF",
      "qtr": "2",
      "desc": "(:53) (Shotgun) 17-J.Allen pass deep right to 83-K.Latu for 25 yards, TOUCHDOWN [43-A.Van Ginkel].",
      "id": "00-0040363",
      "kind": "pass"
    },
    {
      "week": 9,
      "game": "2026_09_CIN_ATL",
      "team": "ATL",
      "qtr": "1",
      "desc": "(11:17) 62-C.Levin and 68-K.Hinton reported in as eligible. 9-M.Penix pass short right to 89-C.Woerner for 1 yard, TOUCHDOWN.",
      "id": "00-0036429",
      "kind": "pass"
    },
    {
      "week": 9,
      "game": "2026_09_CLE_NO",
      "team": "NO",
      "qtr": "4",
      "desc": "(1:00) (Shotgun) 30-A.Estime left tackle for 2 yards, TOUCHDOWN.",
      "id": "00-0039373",
      "kind": "rush"
    },
    {
      "week": 9,
      "game": "2026_09_DAL_IND",
      "team": "IND",
      "qtr": "3",
      "desc": "(1:27) (Shotgun) 17-D.Jones pass short left to 16-A.Dulin for 55 yards, TOUCHDOWN.",
      "id": "00-0035021",
      "kind": "pass"
    },
    {
      "week": 9,
      "game": "2026_09_GB_NE",
      "team": "NE",
      "qtr": "4",
      "desc": "(4:00) 9-C.Kiner left end for 4 yards, TOUCHDOWN. GB-58-I.McDuffie was injured during the play.",
      "id": "00-0040556",
      "kind": "rush"
    },
    {
      "week": 9,
      "game": "2026_09_HOU_LAC",
      "team": "LAC",
      "qtr": "4",
      "desc": "(4:24) (Shotgun) 7-D.Uiagalelei pass short middle to 12-D.Davis for 15 yards, TOUCHDOWN.",
      "id": "00-0038573",
      "kind": "pass"
    },
    {
      "week": 10,
      "game": "2026_10_JAX_TEN",
      "team": "JAX",
      "qtr": "4",
      "desc": "(9:50) 16-T.Lawrence pass deep right to 19-J.Cameron for 25 yards, TOUCHDOWN.",
      "id": "00-0041100",
      "kind": "pass"
    },
    {
      "week": 10,
      "game": "2026_10_MIA_IND",
      "team": "IND",
      "qtr": "2",
      "desc": "(:44) (Shotgun) 17-D.Jones pass short left to 13-L.Treadwell for 7 yards, TOUCHDOWN.",
      "id": "00-0032951",
      "kind": "pass"
    },
    {
      "week": 10,
      "game": "2026_10_MIN_GB",
      "team": "GB",
      "qtr": "3",
      "desc": "(5:43) (No Huddle) 10-J.Love pass deep right to 87-J.Sturdivant for 32 yards, TOUCHDOWN.",
      "id": "00-0040948",
      "kind": "pass"
    },
    {
      "week": 10,
      "game": "2026_10_MIN_GB",
      "team": "MIN",
      "qtr": "4",
      "desc": "(8:36) (Shotgun) 8-K.Cousins pass short middle to 86-G.Bartholomew for 20 yards, TOUCHDOWN.",
      "id": "00-0040215",
      "kind": "pass"
    },
    {
      "week": 10,
      "game": "2026_10_PIT_CIN",
      "team": "CIN",
      "qtr": "2",
      "desc": "(:14) (Shotgun) 9-J.Burrow pass short middle to 81-D.Meyers for 15 yards, TOUCHDOWN [94-Y.Black].",
      "id": "00-0040785",
      "kind": "pass"
    },
    {
      "week": 11,
      "game": "2026_11_ARI_KC",
      "team": "ARI",
      "qtr": "2",
      "desc": "(9:53) 9-J.Johnson pass short right to 80-S.Fehoko for 2 yards, TOUCHDOWN.",
      "id": "00-0036646",
      "kind": "pass"
    },
    {
      "week": 11,
      "game": "2026_11_IND_HOU",
      "team": "HOU",
      "qtr": "3",
      "desc": "(4:28) (Shotgun) 7-C.Stroud pass short right to 83-M.Klein for 13 yards, TOUCHDOWN. ** Injury Update: IND-34-K.Gushiken has returned to the ",
      "id": "00-0041472",
      "kind": "pass"
    },
    {
      "week": 11,
      "game": "2026_11_LV_DEN",
      "team": "LV",
      "qtr": "3",
      "desc": "(5:20) 15-F.Mendoza pass short right to 80-I.Thomas for 19 yards, TOUCHDOWN.",
      "id": "00-0034365",
      "kind": "pass"
    },
    {
      "week": 13,
      "game": "2026_13_HOU_PIT",
      "team": "HOU",
      "qtr": "3",
      "desc": "(8:50) 7-C.Stroud pass short right to 83-M.Klein for 2 yards, TOUCHDOWN.",
      "id": "00-0041472",
      "kind": "pass"
    },
    {
      "week": 13,
      "game": "2026_13_PHI_ARI",
      "team": "PHI",
      "qtr": "3",
      "desc": "(5:06) (Shotgun) 14-J.Milton pass deep middle to 80-D.Cooper for 21 yards, TOUCHDOWN.",
      "id": "00-0040024",
      "kind": "pass"
    },
    {
      "week": 13,
      "game": "2026_13_PHI_ARI",
      "team": "ARI",
      "qtr": "3",
      "desc": "(1:46) (Shotgun) 15-K.Slovis pass deep right to 82-R.Virgil for 23 yards, TOUCHDOWN.",
      "id": "00-0041070",
      "kind": "pass"
    },
    {
      "week": 13,
      "game": "2026_13_PHI_ARI",
      "team": "ARI",
      "qtr": "4",
      "desc": "(3:43) (Shotgun) 15-K.Slovis pass short left to 82-R.Virgil for 91 yards, TOUCHDOWN.",
      "id": "00-0041070",
      "kind": "pass"
    },
    {
      "week": 13,
      "game": "2026_13_SF_NYG",
      "team": "NYG",
      "qtr": "2",
      "desc": "(2:11) 18-J.McCarthy pass short right to 26-D.Singletary for 5 yards, TOUCHDOWN.",
      "id": "00-0035250",
      "kind": "pass"
    },
    {
      "week": 14,
      "game": "2026_14_ATL_CLE",
      "team": "CLE",
      "qtr": "1",
      "desc": "(8:48) 23-R.Sanders left end for 33 yards, TOUCHDOWN.",
      "id": "00-0040466",
      "kind": "rush"
    },
    {
      "week": 14,
      "game": "2026_14_ATL_CLE",
      "team": "CLE",
      "qtr": "2",
      "desc": "(2:48) 23-R.Sanders left guard for 3 yards, TOUCHDOWN.",
      "id": "00-0040466",
      "kind": "rush"
    },
    {
      "week": 14,
      "game": "2026_14_TB_BAL",
      "team": "BAL",
      "qtr": "1",
      "desc": "(8:42) 11-J.Brissett pass short right to 85-J.Cuevas for 4 yards, TOUCHDOWN. TB-45-J.Trotter was injured during the play.",
      "id": "00-0040887",
      "kind": "pass"
    },
    {
      "week": 14,
      "game": "2026_14_TB_BAL",
      "team": "BAL",
      "qtr": "4",
      "desc": "(10:04) 11-J.Brissett pass short right to 85-J.Cuevas for 6 yards, TOUCHDOWN.",
      "id": "00-0040887",
      "kind": "pass"
    },
    {
      "week": 15,
      "game": "2026_15_CLE_NYG",
      "team": "CLE",
      "qtr": "2",
      "desc": "(8:37) 70-Z.Zinter reported in as eligible. 23-R.Sanders left guard for 1 yard, TOUCHDOWN.",
      "id": "00-0040466",
      "kind": "rush"
    },
    {
      "week": 15,
      "game": "2026_15_NO_TB",
      "team": "NO",
      "qtr": "3",
      "desc": "(4:09) 66-W.Sherman reported in as eligible. 30-A.Estime right tackle for 46 yards, TOUCHDOWN.",
      "id": "00-0039373",
      "kind": "rush"
    },
    {
      "week": 15,
      "game": "2026_15_NO_TB",
      "team": "NO",
      "qtr": "4",
      "desc": "(1:50) (Shotgun) 30-A.Estime right guard for 2 yards, TOUCHDOWN.",
      "id": "00-0039373",
      "kind": "rush"
    },
    {
      "week": 15,
      "game": "2026_15_NYJ_ARI",
      "team": "ARI",
      "qtr": "4",
      "desc": "(8:25) 19-C.Beck pass short left to 82-R.Virgil for 2 yards, TOUCHDOWN.",
      "id": "00-0041070",
      "kind": "pass"
    },
    {
      "week": 15,
      "game": "2026_15_SF_LAC",
      "team": "LAC",
      "qtr": "4",
      "desc": "(1:55) (Shotgun) 10-J.Herbert pass short middle to 12-D.Davis for 14 yards, TOUCHDOWN.",
      "id": "00-0038573",
      "kind": "pass"
    },
    {
      "week": 16,
      "game": "2026_16_ARI_NO",
      "team": "NO",
      "qtr": "1",
      "desc": "(4:29) (No Huddle) 30-A.Estime right guard for 3 yards, TOUCHDOWN.",
      "id": "00-0039373",
      "kind": "rush"
    },
    {
      "week": 16,
      "game": "2026_16_ARI_NO",
      "team": "NO",
      "qtr": "4",
      "desc": "(11:15) 30-A.Estime left guard for 1 yard, TOUCHDOWN.",
      "id": "00-0039373",
      "kind": "rush"
    },
    {
      "week": 16,
      "game": "2026_16_JAX_DAL",
      "team": "JAX",
      "qtr": "4",
      "desc": "(12:03) (Shotgun) 16-T.Lawrence pass short middle to 20-A.Abdullah for 7 yards, TOUCHDOWN.",
      "id": "00-0032104",
      "kind": "pass"
    }
  ]
};
// --- END SYNC ---
