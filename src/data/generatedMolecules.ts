import type { Atom3D, Bond3D } from "./moleculesData";

export const GENERATED_MOLECULES: Record<string, { atoms: Atom3D[]; bonds: Bond3D[] }> = {
  "3a1p": {
    "atoms": [
      {
        "id": "O1",
        "element": "O",
        "x": -2.869,
        "y": -0.261,
        "z": 0.093,
        "label": "\u2013OH"
      },
      {
        "id": "C1",
        "element": "C",
        "x": -1.439,
        "y": -0.261,
        "z": 0.093
      },
      {
        "id": "C2",
        "element": "C",
        "x": -0.181,
        "y": 0.628,
        "z": 0.093
      },
      {
        "id": "C3",
        "element": "C",
        "x": 1.076,
        "y": -0.261,
        "z": 0.093
      },
      {
        "id": "N1",
        "element": "N",
        "x": 2.276,
        "y": 0.588,
        "z": 0.093,
        "label": "\u2013NH\u2082"
      },
      {
        "id": "H_O1_1",
        "element": "H",
        "x": -3.192,
        "y": -1.104,
        "z": -0.263
      },
      {
        "id": "H_C1_2",
        "element": "H",
        "x": -1.248,
        "y": -0.861,
        "z": -0.797
      },
      {
        "id": "H_C1_3",
        "element": "H",
        "x": -1.248,
        "y": -0.861,
        "z": 0.983
      },
      {
        "id": "H_C2_4",
        "element": "H",
        "x": -0.181,
        "y": 1.257,
        "z": 0.983
      },
      {
        "id": "H_C2_5",
        "element": "H",
        "x": -0.181,
        "y": 1.257,
        "z": -0.797
      },
      {
        "id": "H_C3_6",
        "element": "H",
        "x": 1.076,
        "y": -0.89,
        "z": -0.797
      },
      {
        "id": "H_C3_7",
        "element": "H",
        "x": 1.076,
        "y": -0.89,
        "z": 0.983
      },
      {
        "id": "H_N1_8",
        "element": "H",
        "x": 2.045,
        "y": 1.498,
        "z": -0.278
      },
      {
        "id": "H_N1_9",
        "element": "H",
        "x": 2.99,
        "y": 0.162,
        "z": -0.481
      }
    ],
    "bonds": [
      {
        "from": "O1",
        "to": "C1",
        "kind": "covalent"
      },
      {
        "from": "C1",
        "to": "C2",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "C3",
        "kind": "covalent"
      },
      {
        "from": "C3",
        "to": "N1",
        "kind": "covalent"
      },
      {
        "from": "O1",
        "to": "H_O1_1",
        "kind": "covalent"
      },
      {
        "from": "C1",
        "to": "H_C1_2",
        "kind": "covalent"
      },
      {
        "from": "C1",
        "to": "H_C1_3",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "H_C2_4",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "H_C2_5",
        "kind": "covalent"
      },
      {
        "from": "C3",
        "to": "H_C3_6",
        "kind": "covalent"
      },
      {
        "from": "C3",
        "to": "H_C3_7",
        "kind": "covalent"
      },
      {
        "from": "N1",
        "to": "H_N1_8",
        "kind": "covalent"
      },
      {
        "from": "N1",
        "to": "H_N1_9",
        "kind": "covalent"
      }
    ]
  },
  "heap": {
    "atoms": [
      {
        "id": "O_et",
        "element": "O",
        "x": -4.538,
        "y": -0.39,
        "z": 0.097,
        "label": "\u2013OH(Et)"
      },
      {
        "id": "Ce1",
        "element": "C",
        "x": -3.108,
        "y": -0.39,
        "z": 0.097
      },
      {
        "id": "Ce2",
        "element": "C",
        "x": -1.85,
        "y": 0.499,
        "z": 0.097
      },
      {
        "id": "N1",
        "element": "N",
        "x": -0.65,
        "y": -0.349,
        "z": 0.097,
        "label": "\u2013NH\u2013"
      },
      {
        "id": "Cp1",
        "element": "C",
        "x": 0.55,
        "y": 0.499,
        "z": 0.097
      },
      {
        "id": "Cp2",
        "element": "C",
        "x": 1.808,
        "y": -0.39,
        "z": 0.097
      },
      {
        "id": "Cp3",
        "element": "C",
        "x": 3.065,
        "y": 0.499,
        "z": 0.097
      },
      {
        "id": "O_pr",
        "element": "O",
        "x": 4.233,
        "y": -0.326,
        "z": 0.097,
        "label": "\u2013OH(Pr)"
      },
      {
        "id": "H_O_et_1",
        "element": "H",
        "x": -4.861,
        "y": -1.232,
        "z": -0.259
      },
      {
        "id": "H_Ce1_2",
        "element": "H",
        "x": -2.917,
        "y": -0.99,
        "z": -0.793
      },
      {
        "id": "H_Ce1_3",
        "element": "H",
        "x": -2.917,
        "y": -0.99,
        "z": 0.987
      },
      {
        "id": "H_Ce2_4",
        "element": "H",
        "x": -1.85,
        "y": 1.129,
        "z": 0.987
      },
      {
        "id": "H_Ce2_5",
        "element": "H",
        "x": -1.85,
        "y": 1.129,
        "z": -0.793
      },
      {
        "id": "H_N1_6",
        "element": "H",
        "x": -0.65,
        "y": -0.933,
        "z": -0.728
      },
      {
        "id": "H_Cp1_7",
        "element": "H",
        "x": 0.55,
        "y": 1.129,
        "z": 0.987
      },
      {
        "id": "H_Cp1_8",
        "element": "H",
        "x": 0.55,
        "y": 1.129,
        "z": -0.793
      },
      {
        "id": "H_Cp2_9",
        "element": "H",
        "x": 1.808,
        "y": -1.019,
        "z": -0.793
      },
      {
        "id": "H_Cp2_10",
        "element": "H",
        "x": 1.808,
        "y": -1.019,
        "z": 0.987
      },
      {
        "id": "H_Cp3_11",
        "element": "H",
        "x": 3.065,
        "y": 1.129,
        "z": 0.987
      },
      {
        "id": "H_Cp3_12",
        "element": "H",
        "x": 3.065,
        "y": 1.129,
        "z": -0.793
      },
      {
        "id": "H_O_pr_13",
        "element": "H",
        "x": 4.688,
        "y": -0.242,
        "z": -0.756
      }
    ],
    "bonds": [
      {
        "from": "O_et",
        "to": "Ce1",
        "kind": "covalent"
      },
      {
        "from": "Ce1",
        "to": "Ce2",
        "kind": "covalent"
      },
      {
        "from": "Ce2",
        "to": "N1",
        "kind": "covalent"
      },
      {
        "from": "N1",
        "to": "Cp1",
        "kind": "covalent"
      },
      {
        "from": "Cp1",
        "to": "Cp2",
        "kind": "covalent"
      },
      {
        "from": "Cp2",
        "to": "Cp3",
        "kind": "covalent"
      },
      {
        "from": "Cp3",
        "to": "O_pr",
        "kind": "covalent"
      },
      {
        "from": "O_et",
        "to": "H_O_et_1",
        "kind": "covalent"
      },
      {
        "from": "Ce1",
        "to": "H_Ce1_2",
        "kind": "covalent"
      },
      {
        "from": "Ce1",
        "to": "H_Ce1_3",
        "kind": "covalent"
      },
      {
        "from": "Ce2",
        "to": "H_Ce2_4",
        "kind": "covalent"
      },
      {
        "from": "Ce2",
        "to": "H_Ce2_5",
        "kind": "covalent"
      },
      {
        "from": "N1",
        "to": "H_N1_6",
        "kind": "covalent"
      },
      {
        "from": "Cp1",
        "to": "H_Cp1_7",
        "kind": "covalent"
      },
      {
        "from": "Cp1",
        "to": "H_Cp1_8",
        "kind": "covalent"
      },
      {
        "from": "Cp2",
        "to": "H_Cp2_9",
        "kind": "covalent"
      },
      {
        "from": "Cp2",
        "to": "H_Cp2_10",
        "kind": "covalent"
      },
      {
        "from": "Cp3",
        "to": "H_Cp3_11",
        "kind": "covalent"
      },
      {
        "from": "Cp3",
        "to": "H_Cp3_12",
        "kind": "covalent"
      },
      {
        "from": "O_pr",
        "to": "H_O_pr_13",
        "kind": "covalent"
      }
    ]
  },
  "piperazine": {
    "atoms": [
      {
        "id": "N1",
        "element": "N",
        "x": 1.44,
        "y": 0.0,
        "z": 0.24,
        "label": "N1"
      },
      {
        "id": "C2",
        "element": "C",
        "x": 0.72,
        "y": 1.247,
        "z": -0.24
      },
      {
        "id": "C3",
        "element": "C",
        "x": -0.72,
        "y": 1.247,
        "z": 0.24
      },
      {
        "id": "N4",
        "element": "N",
        "x": -1.44,
        "y": 0.0,
        "z": -0.24,
        "label": "N4"
      },
      {
        "id": "C5",
        "element": "C",
        "x": -0.72,
        "y": -1.247,
        "z": 0.24
      },
      {
        "id": "C6",
        "element": "C",
        "x": 0.72,
        "y": -1.247,
        "z": -0.24
      },
      {
        "id": "H_N1_1",
        "element": "H",
        "x": 2.383,
        "y": 0.0,
        "z": -0.123
      },
      {
        "id": "H_C2_1",
        "element": "H",
        "x": 0.735,
        "y": 1.273,
        "z": -1.33
      },
      {
        "id": "H_C2_2",
        "element": "H",
        "x": 1.229,
        "y": 2.128,
        "z": 0.151
      },
      {
        "id": "H_C3_1",
        "element": "H",
        "x": -1.229,
        "y": 2.128,
        "z": -0.151
      },
      {
        "id": "H_C3_2",
        "element": "H",
        "x": -0.735,
        "y": 1.273,
        "z": 1.33
      },
      {
        "id": "H_N4_1",
        "element": "H",
        "x": -2.383,
        "y": 0.0,
        "z": 0.123
      },
      {
        "id": "H_C5_1",
        "element": "H",
        "x": -1.229,
        "y": -2.128,
        "z": -0.151
      },
      {
        "id": "H_C5_2",
        "element": "H",
        "x": -0.735,
        "y": -1.273,
        "z": 1.33
      },
      {
        "id": "H_C6_1",
        "element": "H",
        "x": 0.735,
        "y": -1.273,
        "z": -1.33
      },
      {
        "id": "H_C6_2",
        "element": "H",
        "x": 1.229,
        "y": -2.128,
        "z": 0.151
      }
    ],
    "bonds": [
      {
        "from": "N1",
        "to": "C2",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "C3",
        "kind": "covalent"
      },
      {
        "from": "C3",
        "to": "N4",
        "kind": "covalent"
      },
      {
        "from": "N4",
        "to": "C5",
        "kind": "covalent"
      },
      {
        "from": "C5",
        "to": "C6",
        "kind": "covalent"
      },
      {
        "from": "C6",
        "to": "N1",
        "kind": "covalent"
      },
      {
        "from": "N1",
        "to": "H_N1_1",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "H_C2_1",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "H_C2_2",
        "kind": "covalent"
      },
      {
        "from": "C3",
        "to": "H_C3_1",
        "kind": "covalent"
      },
      {
        "from": "C3",
        "to": "H_C3_2",
        "kind": "covalent"
      },
      {
        "from": "N4",
        "to": "H_N4_1",
        "kind": "covalent"
      },
      {
        "from": "C5",
        "to": "H_C5_1",
        "kind": "covalent"
      },
      {
        "from": "C5",
        "to": "H_C5_2",
        "kind": "covalent"
      },
      {
        "from": "C6",
        "to": "H_C6_1",
        "kind": "covalent"
      },
      {
        "from": "C6",
        "to": "H_C6_2",
        "kind": "covalent"
      }
    ]
  },
  "dmea": {
    "atoms": [
      {
        "id": "O1",
        "element": "O",
        "x": -3.123,
        "y": -0.132,
        "z": 0.356,
        "label": "\u2013OH"
      },
      {
        "id": "C1",
        "element": "C",
        "x": -1.693,
        "y": -0.132,
        "z": 0.356
      },
      {
        "id": "C2",
        "element": "C",
        "x": -0.436,
        "y": 0.757,
        "z": 0.356
      },
      {
        "id": "N1",
        "element": "N",
        "x": 0.765,
        "y": -0.092,
        "z": 0.356,
        "label": "N(Me)\u2082"
      },
      {
        "id": "Cm1",
        "element": "C",
        "x": 1.965,
        "y": 0.757,
        "z": 0.356
      },
      {
        "id": "Cm2",
        "element": "C",
        "x": 0.765,
        "y": -0.941,
        "z": -0.845
      },
      {
        "id": "H_Cm2_1",
        "element": "H",
        "x": 1.667,
        "y": -0.748,
        "z": -1.426
      },
      {
        "id": "H_Cm2_2",
        "element": "H",
        "x": -0.113,
        "y": -0.714,
        "z": -1.45
      },
      {
        "id": "H_Cm2_3",
        "element": "H",
        "x": 0.74,
        "y": -1.989,
        "z": -0.548
      },
      {
        "id": "H_O1_1",
        "element": "H",
        "x": -3.446,
        "y": -0.975,
        "z": -0.0
      },
      {
        "id": "H_C1_2",
        "element": "H",
        "x": -1.502,
        "y": -0.732,
        "z": -0.534
      },
      {
        "id": "H_C1_3",
        "element": "H",
        "x": -1.502,
        "y": -0.732,
        "z": 1.246
      },
      {
        "id": "H_C2_4",
        "element": "H",
        "x": -0.436,
        "y": 1.386,
        "z": 1.246
      },
      {
        "id": "H_C2_5",
        "element": "H",
        "x": -0.436,
        "y": 1.386,
        "z": -0.534
      },
      {
        "id": "H_Cm1_6",
        "element": "H",
        "x": 1.715,
        "y": 1.74,
        "z": -0.044
      },
      {
        "id": "H_Cm1_7",
        "element": "H",
        "x": 2.735,
        "y": 0.297,
        "z": -0.264
      },
      {
        "id": "H_Cm1_8",
        "element": "H",
        "x": 2.335,
        "y": 0.863,
        "z": 1.376
      }
    ],
    "bonds": [
      {
        "from": "O1",
        "to": "C1",
        "kind": "covalent"
      },
      {
        "from": "C1",
        "to": "C2",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "N1",
        "kind": "covalent"
      },
      {
        "from": "N1",
        "to": "Cm1",
        "kind": "covalent"
      },
      {
        "from": "N1",
        "to": "Cm2",
        "kind": "covalent"
      },
      {
        "from": "Cm2",
        "to": "H_Cm2_1",
        "kind": "covalent"
      },
      {
        "from": "Cm2",
        "to": "H_Cm2_2",
        "kind": "covalent"
      },
      {
        "from": "Cm2",
        "to": "H_Cm2_3",
        "kind": "covalent"
      },
      {
        "from": "O1",
        "to": "H_O1_1",
        "kind": "covalent"
      },
      {
        "from": "C1",
        "to": "H_C1_2",
        "kind": "covalent"
      },
      {
        "from": "C1",
        "to": "H_C1_3",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "H_C2_4",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "H_C2_5",
        "kind": "covalent"
      },
      {
        "from": "Cm1",
        "to": "H_Cm1_6",
        "kind": "covalent"
      },
      {
        "from": "Cm1",
        "to": "H_Cm1_7",
        "kind": "covalent"
      },
      {
        "from": "Cm1",
        "to": "H_Cm1_8",
        "kind": "covalent"
      }
    ]
  },
  "11dmap": {
    "atoms": [
      {
        "id": "O1",
        "element": "O",
        "x": -2.923,
        "y": 0.057,
        "z": -0.015,
        "label": "\u2013OH"
      },
      {
        "id": "C2",
        "element": "C",
        "x": -1.493,
        "y": 0.057,
        "z": -0.015
      },
      {
        "id": "C1",
        "element": "C",
        "x": -0.235,
        "y": 0.946,
        "z": -0.015
      },
      {
        "id": "N1",
        "element": "N",
        "x": 0.965,
        "y": 0.097,
        "z": -0.015,
        "label": "N(Me)\u2082"
      },
      {
        "id": "Cm1",
        "element": "C",
        "x": 2.165,
        "y": 0.946,
        "z": -0.015
      },
      {
        "id": "C3_me",
        "element": "C",
        "x": -1.224,
        "y": -0.79,
        "z": -1.273
      },
      {
        "id": "H_C3_me_1",
        "element": "H",
        "x": -0.422,
        "y": -0.334,
        "z": -1.854
      },
      {
        "id": "H_C3_me_2",
        "element": "H",
        "x": -2.129,
        "y": -0.84,
        "z": -1.878
      },
      {
        "id": "H_C3_me_3",
        "element": "H",
        "x": -0.929,
        "y": -1.797,
        "z": -0.976
      },
      {
        "id": "H_C2_ch",
        "element": "H",
        "x": -1.302,
        "y": -0.543,
        "z": 0.875
      },
      {
        "id": "Cm2",
        "element": "C",
        "x": 0.965,
        "y": -0.751,
        "z": 1.185
      },
      {
        "id": "H_Cm2_1",
        "element": "H",
        "x": 1.867,
        "y": -1.363,
        "z": 1.197
      },
      {
        "id": "H_Cm2_2",
        "element": "H",
        "x": 0.087,
        "y": -1.398,
        "z": 1.173
      },
      {
        "id": "H_Cm2_3",
        "element": "H",
        "x": 0.941,
        "y": -0.122,
        "z": 2.075
      },
      {
        "id": "H_O1_1",
        "element": "H",
        "x": -3.246,
        "y": -0.785,
        "z": -0.371
      },
      {
        "id": "H_C1_2",
        "element": "H",
        "x": -0.235,
        "y": 1.576,
        "z": 0.875
      },
      {
        "id": "H_C1_3",
        "element": "H",
        "x": -0.235,
        "y": 1.576,
        "z": -0.905
      },
      {
        "id": "H_Cm1_4",
        "element": "H",
        "x": 1.915,
        "y": 1.929,
        "z": -0.415
      },
      {
        "id": "H_Cm1_5",
        "element": "H",
        "x": 2.935,
        "y": 0.487,
        "z": -0.635
      },
      {
        "id": "H_Cm1_6",
        "element": "H",
        "x": 2.535,
        "y": 1.053,
        "z": 1.005
      }
    ],
    "bonds": [
      {
        "from": "O1",
        "to": "C2",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "C1",
        "kind": "covalent"
      },
      {
        "from": "C1",
        "to": "N1",
        "kind": "covalent"
      },
      {
        "from": "N1",
        "to": "Cm1",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "C3_me",
        "kind": "covalent"
      },
      {
        "from": "C3_me",
        "to": "H_C3_me_1",
        "kind": "covalent"
      },
      {
        "from": "C3_me",
        "to": "H_C3_me_2",
        "kind": "covalent"
      },
      {
        "from": "C3_me",
        "to": "H_C3_me_3",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "H_C2_ch",
        "kind": "covalent"
      },
      {
        "from": "N1",
        "to": "Cm2",
        "kind": "covalent"
      },
      {
        "from": "Cm2",
        "to": "H_Cm2_1",
        "kind": "covalent"
      },
      {
        "from": "Cm2",
        "to": "H_Cm2_2",
        "kind": "covalent"
      },
      {
        "from": "Cm2",
        "to": "H_Cm2_3",
        "kind": "covalent"
      },
      {
        "from": "O1",
        "to": "H_O1_1",
        "kind": "covalent"
      },
      {
        "from": "C1",
        "to": "H_C1_2",
        "kind": "covalent"
      },
      {
        "from": "C1",
        "to": "H_C1_3",
        "kind": "covalent"
      },
      {
        "from": "Cm1",
        "to": "H_Cm1_4",
        "kind": "covalent"
      },
      {
        "from": "Cm1",
        "to": "H_Cm1_5",
        "kind": "covalent"
      },
      {
        "from": "Cm1",
        "to": "H_Cm1_6",
        "kind": "covalent"
      }
    ]
  },
  "33dmap": {
    "atoms": [
      {
        "id": "O1",
        "element": "O",
        "x": -3.812,
        "y": -0.413,
        "z": -0.267,
        "label": "\u2013OH"
      },
      {
        "id": "C1",
        "element": "C",
        "x": -2.382,
        "y": -0.413,
        "z": -0.267
      },
      {
        "id": "C2",
        "element": "C",
        "x": -1.125,
        "y": 0.476,
        "z": -0.267
      },
      {
        "id": "C3",
        "element": "C",
        "x": 0.133,
        "y": -0.413,
        "z": -0.267
      },
      {
        "id": "N1",
        "element": "N",
        "x": 1.333,
        "y": 0.436,
        "z": -0.267,
        "label": "N(Me)\u2082"
      },
      {
        "id": "Cm1",
        "element": "C",
        "x": 2.533,
        "y": -0.413,
        "z": -0.267
      },
      {
        "id": "Cm2",
        "element": "C",
        "x": 1.333,
        "y": 1.284,
        "z": 0.934
      },
      {
        "id": "H_Cm2_1",
        "element": "H",
        "x": 0.431,
        "y": 1.896,
        "z": 0.946
      },
      {
        "id": "H_Cm2_2",
        "element": "H",
        "x": 2.211,
        "y": 1.931,
        "z": 0.921
      },
      {
        "id": "H_Cm2_3",
        "element": "H",
        "x": 1.357,
        "y": 0.655,
        "z": 1.823
      },
      {
        "id": "H_O1_1",
        "element": "H",
        "x": -4.135,
        "y": -1.256,
        "z": -0.623
      },
      {
        "id": "H_C1_2",
        "element": "H",
        "x": -2.191,
        "y": -1.013,
        "z": -1.157
      },
      {
        "id": "H_C1_3",
        "element": "H",
        "x": -2.191,
        "y": -1.013,
        "z": 0.623
      },
      {
        "id": "H_C2_4",
        "element": "H",
        "x": -1.125,
        "y": 1.105,
        "z": 0.623
      },
      {
        "id": "H_C2_5",
        "element": "H",
        "x": -1.125,
        "y": 1.105,
        "z": -1.157
      },
      {
        "id": "H_C3_6",
        "element": "H",
        "x": 0.133,
        "y": -1.043,
        "z": -1.157
      },
      {
        "id": "H_C3_7",
        "element": "H",
        "x": 0.133,
        "y": -1.043,
        "z": 0.623
      },
      {
        "id": "H_Cm1_8",
        "element": "H",
        "x": 3.045,
        "y": -0.319,
        "z": -1.225
      },
      {
        "id": "H_Cm1_9",
        "element": "H",
        "x": 2.243,
        "y": -1.452,
        "z": -0.11
      },
      {
        "id": "H_Cm1_10",
        "element": "H",
        "x": 3.201,
        "y": -0.098,
        "z": 0.535
      }
    ],
    "bonds": [
      {
        "from": "O1",
        "to": "C1",
        "kind": "covalent"
      },
      {
        "from": "C1",
        "to": "C2",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "C3",
        "kind": "covalent"
      },
      {
        "from": "C3",
        "to": "N1",
        "kind": "covalent"
      },
      {
        "from": "N1",
        "to": "Cm1",
        "kind": "covalent"
      },
      {
        "from": "N1",
        "to": "Cm2",
        "kind": "covalent"
      },
      {
        "from": "Cm2",
        "to": "H_Cm2_1",
        "kind": "covalent"
      },
      {
        "from": "Cm2",
        "to": "H_Cm2_2",
        "kind": "covalent"
      },
      {
        "from": "Cm2",
        "to": "H_Cm2_3",
        "kind": "covalent"
      },
      {
        "from": "O1",
        "to": "H_O1_1",
        "kind": "covalent"
      },
      {
        "from": "C1",
        "to": "H_C1_2",
        "kind": "covalent"
      },
      {
        "from": "C1",
        "to": "H_C1_3",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "H_C2_4",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "H_C2_5",
        "kind": "covalent"
      },
      {
        "from": "C3",
        "to": "H_C3_6",
        "kind": "covalent"
      },
      {
        "from": "C3",
        "to": "H_C3_7",
        "kind": "covalent"
      },
      {
        "from": "Cm1",
        "to": "H_Cm1_8",
        "kind": "covalent"
      },
      {
        "from": "Cm1",
        "to": "H_Cm1_9",
        "kind": "covalent"
      },
      {
        "from": "Cm1",
        "to": "H_Cm1_10",
        "kind": "covalent"
      }
    ]
  },
  "deea": {
    "atoms": [
      {
        "id": "O1",
        "element": "O",
        "x": -3.53,
        "y": 0.252,
        "z": -0.352,
        "label": "\u2013OH"
      },
      {
        "id": "C1",
        "element": "C",
        "x": -2.1,
        "y": 0.252,
        "z": -0.352
      },
      {
        "id": "C2",
        "element": "C",
        "x": -0.843,
        "y": 1.142,
        "z": -0.352
      },
      {
        "id": "N1",
        "element": "N",
        "x": 0.357,
        "y": 0.293,
        "z": -0.352,
        "label": "N(Et)\u2082"
      },
      {
        "id": "Ce1a",
        "element": "C",
        "x": 1.557,
        "y": 1.142,
        "z": -0.352
      },
      {
        "id": "Ce1b",
        "element": "C",
        "x": 2.815,
        "y": 0.252,
        "z": -0.352
      },
      {
        "id": "Ce2a",
        "element": "C",
        "x": 0.357,
        "y": -0.556,
        "z": 0.848
      },
      {
        "id": "Ce2b",
        "element": "C",
        "x": -0.604,
        "y": -1.741,
        "z": 0.639
      },
      {
        "id": "H_Ce2a_1",
        "element": "H",
        "x": 0.03,
        "y": 0.03,
        "z": 1.707
      },
      {
        "id": "H_Ce2a_2",
        "element": "H",
        "x": 1.364,
        "y": -0.932,
        "z": 1.027
      },
      {
        "id": "H_Ce2b_1",
        "element": "H",
        "x": -0.088,
        "y": -2.536,
        "z": 0.102
      },
      {
        "id": "H_Ce2b_2",
        "element": "H",
        "x": -1.467,
        "y": -1.411,
        "z": 0.06
      },
      {
        "id": "H_Ce2b_3",
        "element": "H",
        "x": -0.938,
        "y": -2.113,
        "z": 1.608
      },
      {
        "id": "H_O1_1",
        "element": "H",
        "x": -3.854,
        "y": -0.59,
        "z": -0.708
      },
      {
        "id": "H_C1_2",
        "element": "H",
        "x": -1.91,
        "y": -0.347,
        "z": -1.242
      },
      {
        "id": "H_C1_3",
        "element": "H",
        "x": -1.91,
        "y": -0.347,
        "z": 0.538
      },
      {
        "id": "H_C2_4",
        "element": "H",
        "x": -0.843,
        "y": 1.771,
        "z": 0.538
      },
      {
        "id": "H_C2_5",
        "element": "H",
        "x": -0.843,
        "y": 1.771,
        "z": -1.242
      },
      {
        "id": "H_Ce1a_6",
        "element": "H",
        "x": 1.557,
        "y": 1.771,
        "z": 0.538
      },
      {
        "id": "H_Ce1a_7",
        "element": "H",
        "x": 1.557,
        "y": 1.771,
        "z": -1.242
      },
      {
        "id": "H_Ce1b_8",
        "element": "H",
        "x": 3.326,
        "y": 0.347,
        "z": -1.31
      },
      {
        "id": "H_Ce1b_9",
        "element": "H",
        "x": 2.525,
        "y": -0.787,
        "z": -0.196
      },
      {
        "id": "H_Ce1b_10",
        "element": "H",
        "x": 3.483,
        "y": 0.568,
        "z": 0.449
      }
    ],
    "bonds": [
      {
        "from": "O1",
        "to": "C1",
        "kind": "covalent"
      },
      {
        "from": "C1",
        "to": "C2",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "N1",
        "kind": "covalent"
      },
      {
        "from": "N1",
        "to": "Ce1a",
        "kind": "covalent"
      },
      {
        "from": "Ce1a",
        "to": "Ce1b",
        "kind": "covalent"
      },
      {
        "from": "N1",
        "to": "Ce2a",
        "kind": "covalent"
      },
      {
        "from": "Ce2a",
        "to": "Ce2b",
        "kind": "covalent"
      },
      {
        "from": "Ce2a",
        "to": "H_Ce2a_1",
        "kind": "covalent"
      },
      {
        "from": "Ce2a",
        "to": "H_Ce2a_2",
        "kind": "covalent"
      },
      {
        "from": "Ce2b",
        "to": "H_Ce2b_1",
        "kind": "covalent"
      },
      {
        "from": "Ce2b",
        "to": "H_Ce2b_2",
        "kind": "covalent"
      },
      {
        "from": "Ce2b",
        "to": "H_Ce2b_3",
        "kind": "covalent"
      },
      {
        "from": "O1",
        "to": "H_O1_1",
        "kind": "covalent"
      },
      {
        "from": "C1",
        "to": "H_C1_2",
        "kind": "covalent"
      },
      {
        "from": "C1",
        "to": "H_C1_3",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "H_C2_4",
        "kind": "covalent"
      },
      {
        "from": "C2",
        "to": "H_C2_5",
        "kind": "covalent"
      },
      {
        "from": "Ce1a",
        "to": "H_Ce1a_6",
        "kind": "covalent"
      },
      {
        "from": "Ce1a",
        "to": "H_Ce1a_7",
        "kind": "covalent"
      },
      {
        "from": "Ce1b",
        "to": "H_Ce1b_8",
        "kind": "covalent"
      },
      {
        "from": "Ce1b",
        "to": "H_Ce1b_9",
        "kind": "covalent"
      },
      {
        "from": "Ce1b",
        "to": "H_Ce1b_10",
        "kind": "covalent"
      }
    ]
  },
  "phenylalanine": {
    "atoms": [
      {
        "id": "ArC1",
        "element": "C",
        "x": -0.541,
        "y": -0.613,
        "z": 0.469
      },
      {
        "id": "ArC2",
        "element": "C",
        "x": -1.236,
        "y": 0.59,
        "z": 0.469
      },
      {
        "id": "ArC3",
        "element": "C",
        "x": -2.626,
        "y": 0.59,
        "z": 0.469
      },
      {
        "id": "ArC4",
        "element": "C",
        "x": -3.321,
        "y": -0.613,
        "z": 0.469,
        "label": "Phenyl"
      },
      {
        "id": "ArC5",
        "element": "C",
        "x": -2.626,
        "y": -1.817,
        "z": 0.469
      },
      {
        "id": "ArC6",
        "element": "C",
        "x": -1.236,
        "y": -1.817,
        "z": 0.469
      },
      {
        "id": "H_Ar2",
        "element": "H",
        "x": -0.696,
        "y": 1.526,
        "z": 0.469
      },
      {
        "id": "H_Ar3",
        "element": "H",
        "x": -3.166,
        "y": 1.526,
        "z": 0.469
      },
      {
        "id": "H_Ar4",
        "element": "H",
        "x": -4.401,
        "y": -0.613,
        "z": 0.469
      },
      {
        "id": "H_Ar5",
        "element": "H",
        "x": -3.166,
        "y": -2.752,
        "z": 0.469
      },
      {
        "id": "H_Ar6",
        "element": "H",
        "x": -0.696,
        "y": -2.752,
        "z": 0.469
      },
      {
        "id": "C_beta",
        "element": "C",
        "x": 0.969,
        "y": -0.613,
        "z": 0.469
      },
      {
        "id": "C_alpha",
        "element": "C",
        "x": 1.482,
        "y": 0.724,
        "z": -0.097
      },
      {
        "id": "H_cb_1",
        "element": "H",
        "x": 1.332,
        "y": -1.433,
        "z": -0.151
      },
      {
        "id": "H_cb_2",
        "element": "H",
        "x": 1.332,
        "y": -0.74,
        "z": 1.489
      },
      {
        "id": "N_am",
        "element": "N",
        "x": 0.698,
        "y": 1.086,
        "z": -1.286,
        "label": "\u2013NH\u2082"
      },
      {
        "id": "H_n_1",
        "element": "H",
        "x": 0.892,
        "y": 0.43,
        "z": -2.029
      },
      {
        "id": "H_n_2",
        "element": "H",
        "x": 0.951,
        "y": 2.017,
        "z": -1.585
      },
      {
        "id": "H_ca",
        "element": "H",
        "x": 1.376,
        "y": 1.502,
        "z": 0.659
      },
      {
        "id": "C_carb",
        "element": "C",
        "x": 2.947,
        "y": 0.584,
        "z": -0.478,
        "label": "\u2013COOH"
      },
      {
        "id": "O_c1",
        "element": "O",
        "x": 3.438,
        "y": -0.533,
        "z": -0.633
      },
      {
        "id": "O_c2",
        "element": "O",
        "x": 3.709,
        "y": 1.686,
        "z": -0.648
      },
      {
        "id": "H_o2",
        "element": "H",
        "x": 4.586,
        "y": 2.037,
        "z": -0.865
      }
    ],
    "bonds": [
      {
        "from": "ArC1",
        "to": "ArC2",
        "kind": "double"
      },
      {
        "from": "ArC2",
        "to": "ArC3",
        "kind": "covalent"
      },
      {
        "from": "ArC2",
        "to": "H_Ar2",
        "kind": "covalent"
      },
      {
        "from": "ArC3",
        "to": "ArC4",
        "kind": "double"
      },
      {
        "from": "ArC3",
        "to": "H_Ar3",
        "kind": "covalent"
      },
      {
        "from": "ArC4",
        "to": "ArC5",
        "kind": "covalent"
      },
      {
        "from": "ArC4",
        "to": "H_Ar4",
        "kind": "covalent"
      },
      {
        "from": "ArC5",
        "to": "ArC6",
        "kind": "double"
      },
      {
        "from": "ArC5",
        "to": "H_Ar5",
        "kind": "covalent"
      },
      {
        "from": "ArC6",
        "to": "ArC1",
        "kind": "covalent"
      },
      {
        "from": "ArC6",
        "to": "H_Ar6",
        "kind": "covalent"
      },
      {
        "from": "ArC1",
        "to": "C_beta",
        "kind": "covalent"
      },
      {
        "from": "C_beta",
        "to": "C_alpha",
        "kind": "covalent"
      },
      {
        "from": "C_beta",
        "to": "H_cb_1",
        "kind": "covalent"
      },
      {
        "from": "C_beta",
        "to": "H_cb_2",
        "kind": "covalent"
      },
      {
        "from": "C_alpha",
        "to": "N_am",
        "kind": "covalent"
      },
      {
        "from": "N_am",
        "to": "H_n_1",
        "kind": "covalent"
      },
      {
        "from": "N_am",
        "to": "H_n_2",
        "kind": "covalent"
      },
      {
        "from": "C_alpha",
        "to": "H_ca",
        "kind": "covalent"
      },
      {
        "from": "C_alpha",
        "to": "C_carb",
        "kind": "covalent"
      },
      {
        "from": "C_carb",
        "to": "O_c1",
        "kind": "double"
      },
      {
        "from": "C_carb",
        "to": "O_c2",
        "kind": "covalent"
      },
      {
        "from": "O_c2",
        "to": "H_o2",
        "kind": "covalent"
      }
    ]
  },
  "tryptophan": {
    "atoms": [
      {
        "id": "IndC1",
        "element": "C",
        "x": -0.728,
        "y": -0.782,
        "z": 0.513
      },
      {
        "id": "IndC2",
        "element": "C",
        "x": -1.932,
        "y": -0.087,
        "z": 0.513
      },
      {
        "id": "IndC3",
        "element": "C",
        "x": -3.136,
        "y": -0.782,
        "z": 0.513
      },
      {
        "id": "IndC4",
        "element": "C",
        "x": -3.136,
        "y": -2.172,
        "z": 0.513,
        "label": "Indole"
      },
      {
        "id": "IndC5",
        "element": "C",
        "x": -1.932,
        "y": -2.867,
        "z": 0.513
      },
      {
        "id": "IndC6",
        "element": "C",
        "x": -0.728,
        "y": -2.172,
        "z": 0.513
      },
      {
        "id": "H_Ind2",
        "element": "H",
        "x": -1.932,
        "y": 0.993,
        "z": 0.513
      },
      {
        "id": "H_Ind3",
        "element": "H",
        "x": -4.071,
        "y": -0.242,
        "z": 0.513
      },
      {
        "id": "H_Ind4",
        "element": "H",
        "x": -4.071,
        "y": -2.712,
        "z": 0.513
      },
      {
        "id": "H_Ind5",
        "element": "H",
        "x": -1.932,
        "y": -3.947,
        "z": 0.513
      },
      {
        "id": "Ind_C3",
        "element": "C",
        "x": 0.612,
        "y": -0.532,
        "z": 0.513
      },
      {
        "id": "Ind_N1",
        "element": "N",
        "x": 0.572,
        "y": -2.422,
        "z": 0.513,
        "label": "Indole NH"
      },
      {
        "id": "Ind_C2",
        "element": "C",
        "x": 1.422,
        "y": -1.477,
        "z": 0.513
      },
      {
        "id": "H_IndN1",
        "element": "H",
        "x": 1.389,
        "y": -3.016,
        "z": 0.513
      },
      {
        "id": "H_IndC2",
        "element": "H",
        "x": 2.502,
        "y": -1.477,
        "z": 0.513
      },
      {
        "id": "C_beta",
        "element": "C",
        "x": 1.572,
        "y": 0.62,
        "z": 0.513
      },
      {
        "id": "C_alpha",
        "element": "C",
        "x": 0.98,
        "y": 1.781,
        "z": -0.307
      },
      {
        "id": "H_cb_1",
        "element": "H",
        "x": 2.516,
        "y": 0.306,
        "z": 0.069
      },
      {
        "id": "H_cb_2",
        "element": "H",
        "x": 1.744,
        "y": 0.949,
        "z": 1.538
      },
      {
        "id": "N_am",
        "element": "N",
        "x": 0.172,
        "y": 1.241,
        "z": -1.409,
        "label": "\u2013NH\u2082"
      },
      {
        "id": "H_n_1",
        "element": "H",
        "x": 0.772,
        "y": 1.023,
        "z": -2.192
      },
      {
        "id": "H_n_2",
        "element": "H",
        "x": -0.514,
        "y": 1.927,
        "z": -1.692
      },
      {
        "id": "H_ca",
        "element": "H",
        "x": 0.351,
        "y": 2.397,
        "z": 0.337
      },
      {
        "id": "C_carb",
        "element": "C",
        "x": 2.108,
        "y": 2.628,
        "z": -0.873,
        "label": "\u2013COOH"
      },
      {
        "id": "O_c1",
        "element": "O",
        "x": 3.204,
        "y": 2.119,
        "z": -1.103
      },
      {
        "id": "O_c2",
        "element": "O",
        "x": 1.907,
        "y": 3.939,
        "z": -1.125
      },
      {
        "id": "H_o2",
        "element": "H",
        "x": 2.291,
        "y": 4.769,
        "z": -1.448
      }
    ],
    "bonds": [
      {
        "from": "IndC1",
        "to": "IndC2",
        "kind": "covalent"
      },
      {
        "from": "IndC2",
        "to": "IndC3",
        "kind": "double"
      },
      {
        "from": "IndC2",
        "to": "H_Ind2",
        "kind": "covalent"
      },
      {
        "from": "IndC3",
        "to": "IndC4",
        "kind": "covalent"
      },
      {
        "from": "IndC3",
        "to": "H_Ind3",
        "kind": "covalent"
      },
      {
        "from": "IndC4",
        "to": "IndC5",
        "kind": "double"
      },
      {
        "from": "IndC4",
        "to": "H_Ind4",
        "kind": "covalent"
      },
      {
        "from": "IndC5",
        "to": "IndC6",
        "kind": "covalent"
      },
      {
        "from": "IndC5",
        "to": "H_Ind5",
        "kind": "covalent"
      },
      {
        "from": "IndC6",
        "to": "IndC1",
        "kind": "double"
      },
      {
        "from": "IndC1",
        "to": "Ind_C3",
        "kind": "covalent"
      },
      {
        "from": "Ind_C3",
        "to": "Ind_C2",
        "kind": "double"
      },
      {
        "from": "Ind_C2",
        "to": "Ind_N1",
        "kind": "covalent"
      },
      {
        "from": "Ind_N1",
        "to": "IndC6",
        "kind": "covalent"
      },
      {
        "from": "Ind_N1",
        "to": "H_IndN1",
        "kind": "covalent"
      },
      {
        "from": "Ind_C2",
        "to": "H_IndC2",
        "kind": "covalent"
      },
      {
        "from": "Ind_C3",
        "to": "C_beta",
        "kind": "covalent"
      },
      {
        "from": "C_beta",
        "to": "C_alpha",
        "kind": "covalent"
      },
      {
        "from": "C_beta",
        "to": "H_cb_1",
        "kind": "covalent"
      },
      {
        "from": "C_beta",
        "to": "H_cb_2",
        "kind": "covalent"
      },
      {
        "from": "C_alpha",
        "to": "N_am",
        "kind": "covalent"
      },
      {
        "from": "N_am",
        "to": "H_n_1",
        "kind": "covalent"
      },
      {
        "from": "N_am",
        "to": "H_n_2",
        "kind": "covalent"
      },
      {
        "from": "C_alpha",
        "to": "H_ca",
        "kind": "covalent"
      },
      {
        "from": "C_alpha",
        "to": "C_carb",
        "kind": "covalent"
      },
      {
        "from": "C_carb",
        "to": "O_c1",
        "kind": "double"
      },
      {
        "from": "C_carb",
        "to": "O_c2",
        "kind": "covalent"
      },
      {
        "from": "O_c2",
        "to": "H_o2",
        "kind": "covalent"
      }
    ]
  }
} as Record<string, { atoms: Atom3D[]; bonds: Bond3D[] }>;
