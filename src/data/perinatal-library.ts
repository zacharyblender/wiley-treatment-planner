import { Problem } from '../types/wiley';

// --- Sample Data ---

export const perinatalLibrary: Problem[] = [
  {
    id: "prob_ppa",
    label: "Anxiety - Perinatal",
    definitions: [
      { id: "def_check", label: "Excessive checking behaviors regarding infant safety" },
      { id: "def_sleep", label: "Sleep disturbance unrelated to infant feeding needs" },
      { id: "def_worry", label: "Excessive worry about infant health" },
      { id: "def_flash", label: "Flashbacks of labor or traumatic birth event" },
    ],
    goals: [
      {
        id: "goal_restorative_sleep",
        label: "Client will eliminate compulsive checking behaviors to allow for restorative sleep and daily functioning.",
        defaultTargetDays: 90,
        objectives: [
          {
            id: "obj_reduce_checking",
            label: "Client will reduce frequency of checking infant's breathing from 20x/night to {variable} per night.",
            hasVariable: true,
            variablePlaceholder: "e.g., 1x",
            interventions: [
              {
                id: "int_response_prevention",
                label: 'Clinician will teach "Response Prevention" techniques to help client delay and eventually resist the urge to check on the infant.',
                modality: "CBT/ERP",
              },
              {
                id: "int_sleep_logs",
                label: "Clinician will review sleep logs to track progress and identify patterns of arousal.",
                modality: "Assessment",
              }
            ],
          },
          {
            id: "obj_cognitive_distortions",
            label: 'Client will verbalize three (3) cognitive distortions related to "being a bad mother".',
            hasVariable: false,
            interventions: [
              {
                id: "int_cbt_challenge",
                label: "Clinician will utilize Cognitive Behavioral Therapy (CBT) to assist client in identifying and challenging irrational thoughts regarding maternal inadequacy.",
                modality: "CBT",
              }
            ],
          },
          {
            id: "obj_sleep_hygiene",
            label: "Client will implement sleep hygiene routine {variable}.",
            hasVariable: true,
            variablePlaceholder: "e.g., 3 nights per week",
            interventions: [
               {
                id: "int_psychoed_sleep",
                label: "Clinician will provide psychoeducation on the physiological impact of sleep deprivation on anxiety.",
                modality: "Psychoeducation",
               }
            ]
          }
        ],
      },
    ],
  },
  {
    id: "prob_ppd",
    label: "Depression - Postpartum",
    definitions: [
      { id: "def_tearfulness", label: "Frequent tearfulness without clear provocation" },
      { id: "def_bonding", label: "Lack of emotional bonding with infant" },
      { id: "def_isolation", label: "Social withdrawal from partner and support systems" }
    ],
    goals: [
      {
        id: "goal_bonding",
        label: "Report adequate bonding with infant and ability to interpret infant cues.",
        defaultTargetDays: 90,
        objectives: [
          {
            id: "obj_skin_to_skin",
            label: "Client will spend {variable} minutes skin-to-skin with infant daily.",
            hasVariable: true,
            variablePlaceholder: "e.g., 15",
            interventions: [
              {
                id: "int_oxy_ed",
                label: "Clinician will educate on oxytocin benefits and the physiology of attachment.",
                modality: "Psychoeducation",
              }
            ]
          },
          {
            id: "obj_pleasant_activity",
            label: "Client will engage in one pleasant activity not related to childcare {variable}.",
            hasVariable: true,
            variablePlaceholder: "e.g., once weekly",
            interventions: [
                {
                    id: "int_behavioral_activation",
                    label: "Clinician will use Behavioral Activation to help client schedule and commit to non-maternal identity activities.",
                    modality: "Behavioral Activation"
                }
            ]
          }
        ]
      }
    ]
  }
];