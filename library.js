/* Coach Book built-in programme library.
   Each exercise: [name, sets, reps, load/effort, rest, coaching note]
   RIR = reps in reserve (reps left in the tank). RPE = effort out of 10. */
const RIR_NOTE = 'RIR = reps in reserve. "RIR 2" means stop when you could only do 2 more good reps.';
const PROGRESS = 'Progression: when you hit the top of the rep range on every set, add weight next time (2.5kg upper body, 5kg lower body) and work back up the range.';

const LIBRARY = [
  /* ---------------- 2 DAYS ---------------- */
  { id: 'lib-fb2', name: 'Full Body 2-Day: Foundations', days: 2, goal: 'general', split: 'Full body', level: 'Beginner', weeks: '8',
    notes: `Two full-body sessions a week, at least 2 days apart (e.g. Mon & Thu).\nFocus on clean technique first, then add weight.\n${PROGRESS}\n${RIR_NOTE}`,
    plan: [
      ['Day A', [['Goblet Squat', '3', '10', 'RIR 3', '90s', 'Elbows inside knees, sit between the heels'], ['Dumbbell Bench Press', '3', '10', 'RIR 3', '90s'], ['Lat Pulldown', '3', '10-12', 'RIR 2', '90s', 'Pull elbows to back pockets'], ['Romanian Deadlift', '3', '10', 'RIR 3', '90s', 'Soft knees, push hips back'], ['Dumbbell Shoulder Press', '2', '10-12', 'RIR 2', '60s'], ['Plank', '3', '30-45s', '', '45s']]],
      ['Day B', [['Leg Press', '3', '10-12', 'RIR 2', '90s'], ['Dumbbell Row', '3', '10 each', 'RIR 2', '60s'], ['Push-up', '3', 'AMRAP', 'RIR 2', '60s', 'Elevate hands if needed'], ['Hip Thrust', '3', '10-12', 'RIR 2', '90s', 'Pause 1s at the top'], ['Face Pull', '2', '15', '', '60s'], ['Cable Crunch', '3', '12', '', '45s']]]
    ] },
  { id: 'lib-wl2', name: 'Weight Loss 2-Day: Strength + Conditioning', days: 2, goal: 'fatloss', split: 'Full body', level: 'All levels', weeks: '8',
    notes: `Two sessions a week that keep muscle while you lose fat.\nAim for 8-10k steps every day, a moderate calorie deficit and protein at every meal. The gym keeps the muscle; food drives the fat loss.\n${RIR_NOTE}`,
    plan: [
      ['Day A', [['Goblet Squat', '3', '12', 'RIR 2', '60s'], ['Push-up', '3', 'AMRAP', 'RIR 1', '60s'], ['Seated Cable Row', '3', '12', 'RIR 2', '60s'], ['Walking Lunge', '3', '10 each', '', '60s'], ['Kettlebell Swing', '4', '15', '', '45s', 'Snap the hips, arms are just hooks'], ['Assault Bike', '6', '20s hard / 40s easy', 'Hard effort', '', 'Finisher']]],
      ['Day B', [['Trap Bar Deadlift', '3', '8', 'RIR 2', '2 min'], ['Incline Dumbbell Press', '3', '10-12', 'RIR 2', '60s'], ['Lat Pulldown', '3', '12', 'RIR 2', '60s'], ['Step-up', '3', '10 each', '', '60s'], ['Farmer\'s Carry', '4', '30m', 'Heavy', '60s', 'Tall posture, no leaning'], ['Rowing Machine', '1', '10 min', 'Steady pace', '', 'Could hold a conversation']]]
    ] },
  { id: 'lib-gg2', name: 'Glute Growth 2-Day', days: 2, goal: 'glutes', split: 'Lower focus full body', level: 'Beginner-Intermediate', weeks: '10',
    notes: `Two glute-focused sessions with a little upper body to keep things balanced.\nControl the lowering on every rep and squeeze hard at the top.\n${PROGRESS}\n${RIR_NOTE}`,
    plan: [
      ['Glutes & Hamstrings', [['Hip Thrust', '4', '8-10', 'RIR 1-2', '2 min', 'Chin tucked, ribs down, 1s squeeze at top'], ['Romanian Deadlift', '3', '8-10', 'RIR 2', '2 min'], ['Bulgarian Split Squat', '3', '10 each', 'RIR 2', '90s', 'Lean torso forward slightly for more glute'], ['Leg Curl', '3', '12', 'RIR 1', '60s'], ['Cable Kickback', '3', '15 each', '', '45s'], ['Lat Pulldown', '3', '10-12', 'RIR 2', '60s']]],
      ['Glutes & Quads', [['Back Squat', '4', '6-8', 'RIR 2', '2-3 min'], ['B-Stance Hip Thrust', '3', '10 each', 'RIR 1-2', '90s'], ['Walking Lunge', '3', '12 each', '', '90s', 'Longer steps = more glute'], ['Hip Abduction', '3', '15-20', 'RIR 0-1', '45s'], ['Dumbbell Shoulder Press', '3', '10', 'RIR 2', '60s'], ['Seated Cable Row', '3', '10-12', 'RIR 2', '60s']]]
    ] },

  /* ---------------- 3 DAYS ---------------- */
  { id: 'lib-fb3', name: 'Full Body 3-Day: Max Muscle', days: 3, goal: 'muscle', split: 'Full body', level: 'Beginner-Intermediate', weeks: '10',
    notes: `Three full-body sessions a week (e.g. Mon/Wed/Fri). Every muscle gets trained 3 times a week, which is ideal for building size.\n${PROGRESS}\n${RIR_NOTE}`,
    plan: [
      ['Day A', [['Back Squat', '3', '6-8', 'RIR 2', '2-3 min'], ['Bench Press', '3', '6-8', 'RIR 2', '2-3 min'], ['Barbell Row', '3', '8-10', 'RIR 2', '90s'], ['Leg Curl', '3', '10-12', 'RIR 1', '60s'], ['Lateral Raise', '3', '12-15', 'RIR 1', '45s'], ['Tricep Pushdown', '2', '12-15', 'RIR 1', '45s']]],
      ['Day B', [['Romanian Deadlift', '3', '8', 'RIR 2', '2 min'], ['Overhead Press', '3', '6-8', 'RIR 2', '2 min'], ['Lat Pulldown', '3', '10-12', 'RIR 1', '90s'], ['Leg Press', '3', '10-12', 'RIR 1', '90s'], ['Incline Dumbbell Press', '2', '10-12', 'RIR 1', '90s'], ['Bicep Curl', '2', '10-12', 'RIR 1', '45s']]],
      ['Day C', [['Bulgarian Split Squat', '3', '8-10 each', 'RIR 2', '90s'], ['Incline Bench Press', '3', '8', 'RIR 2', '2 min'], ['Chin-up', '3', 'AMRAP', 'RIR 2', '2 min', 'Use assisted machine or band if needed'], ['Hip Thrust', '3', '10', 'RIR 2', '90s'], ['Face Pull', '3', '15', '', '45s'], ['Hammer Curl', '2', '12', 'RIR 1', '45s'], ['Calf Raise', '3', '12-15', 'RIR 1', '45s']]]
    ] },
  { id: 'lib-ppl3', name: 'Push Pull Legs 3-Day', days: 3, goal: 'muscle', split: 'Push / Pull / Legs', level: 'Intermediate', weeks: '10',
    notes: `Classic PPL once a week. Good if you can only train 3 days but like focused sessions.\n${PROGRESS}\n${RIR_NOTE}`,
    plan: [
      ['Push', [['Bench Press', '4', '6-8', 'RIR 2', '2-3 min'], ['Overhead Press', '3', '8', 'RIR 2', '2 min'], ['Incline Dumbbell Press', '3', '10', 'RIR 1', '90s'], ['Lateral Raise', '3', '12-15', 'RIR 1', '45s'], ['Tricep Pushdown', '3', '10-12', 'RIR 1', '60s'], ['Skull Crusher', '2', '10-12', 'RIR 1', '60s']]],
      ['Pull', [['Deadlift', '3', '5', 'RIR 2', '3 min'], ['Pull-up', '3', 'AMRAP', 'RIR 1', '2 min'], ['Seated Cable Row', '3', '10', 'RIR 1', '90s'], ['Face Pull', '3', '15', '', '45s'], ['Bicep Curl', '3', '10-12', 'RIR 1', '60s'], ['Hammer Curl', '2', '12', 'RIR 1', '45s']]],
      ['Legs', [['Back Squat', '4', '6-8', 'RIR 2', '2-3 min'], ['Romanian Deadlift', '3', '8-10', 'RIR 2', '2 min'], ['Leg Press', '3', '10-12', 'RIR 1', '90s'], ['Leg Curl', '3', '12', 'RIR 1', '60s'], ['Calf Raise', '4', '12-15', 'RIR 1', '45s'], ['Hanging Leg Raise', '3', '10', '', '60s']]]
    ] },
  { id: 'lib-gg3', name: 'Glute Growth 3-Day', days: 3, goal: 'glutes', split: 'Glutes / Upper / Glutes', level: 'Intermediate', weeks: '10',
    notes: `Two glute days (one heavy, one higher volume) and one upper body day.\nE.g. Mon glutes heavy, Wed upper, Fri glutes volume.\n${PROGRESS}\n${RIR_NOTE}`,
    plan: [
      ['Glutes Heavy', [['Hip Thrust', '4', '6-8', 'RIR 1-2', '2-3 min', '1s squeeze at the top'], ['Romanian Deadlift', '3', '8', 'RIR 2', '2 min'], ['Bulgarian Split Squat', '3', '8-10 each', 'RIR 2', '90s'], ['Hip Abduction', '3', '15-20', 'RIR 0-1', '45s'], ['Back Extension', '3', '12-15', 'Glute bias', '60s', 'Round upper back, squeeze glutes to come up']]],
      ['Upper Body', [['Lat Pulldown', '3', '10', 'RIR 2', '90s'], ['Dumbbell Shoulder Press', '3', '10', 'RIR 2', '90s'], ['Seated Cable Row', '3', '10-12', 'RIR 1', '60s'], ['Incline Dumbbell Press', '3', '10', 'RIR 2', '60s'], ['Lateral Raise', '3', '15', 'RIR 1', '45s'], ['Cable Crunch', '3', '12', '', '45s']]],
      ['Glutes Volume', [['Back Squat', '3', '8-10', 'RIR 2', '2 min', 'Slightly wider stance'], ['B-Stance Hip Thrust', '3', '10-12 each', 'RIR 1', '90s'], ['Reverse Lunge', '3', '10 each', 'RIR 2', '60s'], ['Leg Curl', '3', '12', 'RIR 1', '60s'], ['Cable Kickback', '3', '15 each', '', '45s'], ['Glute Bridge', '2', '20-25', 'Bodyweight', '45s', 'Burnout finisher']]]
    ] },
  { id: 'lib-wl3', name: 'Weight Loss 3-Day: Strength, Circuit, Strength', days: 3, goal: 'fatloss', split: 'Full body + circuit', level: 'All levels', weeks: '8',
    notes: `Two strength days to keep muscle, one circuit day to push fitness.\nCircuit day: 40s work / 20s rest, move straight to the next exercise, 3-4 rounds, 2 min rest between rounds.\nAim for 8-10k steps daily and a moderate calorie deficit.\n${RIR_NOTE}`,
    plan: [
      ['Strength A', [['Goblet Squat', '3', '10', 'RIR 2', '90s'], ['Dumbbell Bench Press', '3', '10', 'RIR 2', '90s'], ['Seated Cable Row', '3', '12', 'RIR 2', '60s'], ['Romanian Deadlift', '3', '10', 'RIR 2', '90s'], ['Rowing Machine', '8', '30s hard / 30s easy', 'Hard effort', '', 'Finisher']]],
      ['Circuit', [['Kettlebell Swing', '4', '40s', '', '20s'], ['Push-up', '4', '40s', '', '20s'], ['Walking Lunge', '4', '40s', '', '20s'], ['Dumbbell Row', '4', '40s', '', '20s'], ['Plank', '4', '40s', '', '20s'], ['Assault Bike', '4', '40s', 'Hard', '2 min', 'Rest 2 min after this, then next round']]],
      ['Strength B', [['Trap Bar Deadlift', '3', '8', 'RIR 2', '2 min'], ['Incline Dumbbell Press', '3', '10', 'RIR 2', '90s'], ['Lat Pulldown', '3', '12', 'RIR 2', '60s'], ['Step-up', '3', '10 each', '', '60s'], ['Farmer\'s Carry', '4', '30m', 'Heavy', '60s'], ['Treadmill', '1', '20 min', 'Incline walk', '', 'Incline 8-12%, brisk pace']]]
    ] },
  { id: 'lib-str3', name: 'Strength 3-Day: Squat, Bench, Deadlift', days: 3, goal: 'strength', split: 'SBD focus days', level: 'Intermediate', weeks: '8',
    notes: `Each day is built around one of the big three lifts.\nRPE = effort out of 10 (RPE 8 = 2 reps left).\nWeeks 1-3: RPE 7. Weeks 4-6: RPE 8. Week 7: RPE 8-9. Week 8: lighter week, then test or start again heavier.`,
    plan: [
      ['Squat Day', [['Back Squat', '5', '5', 'RPE 7-8', '3-4 min', 'Same depth every rep'], ['Bench Press', '3', '6', 'RPE 7', '2-3 min'], ['Barbell Row', '3', '8', 'RIR 2', '2 min'], ['Leg Curl', '3', '10', 'RIR 1', '60s'], ['Plank', '3', '45s', '', '60s']]],
      ['Bench Day', [['Bench Press', '5', '5', 'RPE 7-8', '3 min', 'Pause on the chest for the last set'], ['Romanian Deadlift', '3', '6', 'RPE 7', '2 min'], ['Overhead Press', '3', '8', 'RIR 2', '2 min'], ['Pull-up', '3', 'AMRAP', 'RIR 1', '2 min'], ['Tricep Pushdown', '3', '12', 'RIR 1', '60s']]],
      ['Deadlift Day', [['Deadlift', '4', '4', 'RPE 7-8', '3-4 min', 'Conventional or sumo'], ['Front Squat', '3', '5', 'RPE 7', '2-3 min'], ['Close-Grip Bench Press', '3', '6', 'RPE 7', '2 min'], ['Lat Pulldown', '3', '10', 'RIR 2', '90s'], ['Hanging Leg Raise', '3', '10', '', '60s']]]
    ] },

  /* ---------------- 4 DAYS ---------------- */
  { id: 'lib-ul4', name: 'Upper / Lower 4-Day: Max Muscle', days: 4, goal: 'muscle', split: 'Upper / Lower', level: 'Intermediate', weeks: '10',
    notes: `Upper, Lower, rest, Upper, Lower (e.g. Mon/Tue/Thu/Fri). Each muscle twice a week with plenty of volume.\n${PROGRESS}\n${RIR_NOTE}`,
    plan: [
      ['Upper A', [['Bench Press', '4', '6-8', 'RIR 2', '2-3 min'], ['Barbell Row', '4', '6-8', 'RIR 2', '2 min'], ['Overhead Press', '3', '8-10', 'RIR 2', '2 min'], ['Lat Pulldown', '3', '10-12', 'RIR 1', '90s'], ['Lateral Raise', '3', '12-15', 'RIR 1', '45s'], ['Bicep Curl', '2', '10-12', 'RIR 1', '45s'], ['Tricep Pushdown', '2', '10-12', 'RIR 1', '45s']]],
      ['Lower A', [['Back Squat', '4', '6-8', 'RIR 2', '2-3 min'], ['Romanian Deadlift', '3', '8-10', 'RIR 2', '2 min'], ['Leg Press', '3', '10-12', 'RIR 1', '90s'], ['Leg Curl', '3', '10-12', 'RIR 1', '60s'], ['Calf Raise', '4', '10-15', 'RIR 1', '45s']]],
      ['Upper B', [['Incline Dumbbell Press', '4', '8-10', 'RIR 2', '2 min'], ['Pull-up', '4', '6-10', 'RIR 1', '2 min'], ['Dumbbell Shoulder Press', '3', '10', 'RIR 2', '90s'], ['Seated Cable Row', '3', '10-12', 'RIR 1', '90s'], ['Face Pull', '3', '15', '', '45s'], ['Hammer Curl', '3', '10-12', 'RIR 1', '45s'], ['Skull Crusher', '3', '10-12', 'RIR 1', '45s']]],
      ['Lower B', [['Deadlift', '3', '5', 'RIR 2', '3 min'], ['Bulgarian Split Squat', '3', '8-10 each', 'RIR 2', '90s'], ['Hip Thrust', '3', '8-12', 'RIR 1', '90s'], ['Leg Extension', '3', '12-15', 'RIR 1', '60s'], ['Leg Curl', '3', '12', 'RIR 1', '60s'], ['Hanging Leg Raise', '3', '10', '', '60s']]]
    ] },
  { id: 'lib-phul4', name: 'Power / Hypertrophy Upper Lower 4-Day', days: 4, goal: 'strength', split: 'Upper / Lower', level: 'Intermediate-Advanced', weeks: '8',
    notes: `Two heavy "power" days for strength and two "hypertrophy" days for size.\nPower days: heavy, long rests, perfect technique. Hypertrophy days: moderate weight, chase the pump.\nRPE = effort out of 10. ${RIR_NOTE}`,
    plan: [
      ['Upper Power', [['Bench Press', '4', '3-5', 'RPE 8', '3 min'], ['Barbell Row', '4', '3-5', 'RPE 8', '2-3 min'], ['Overhead Press', '3', '5-6', 'RPE 8', '2-3 min'], ['Pull-up', '3', '5-6', 'Add weight if easy', '2 min'], ['Skull Crusher', '2', '8', 'RIR 2', '90s'], ['Bicep Curl', '2', '8', 'RIR 2', '90s']]],
      ['Lower Power', [['Back Squat', '4', '3-5', 'RPE 8', '3-4 min'], ['Deadlift', '3', '3-5', 'RPE 8', '3-4 min'], ['Leg Press', '3', '8-10', 'RIR 2', '2 min'], ['Leg Curl', '3', '6-8', 'RIR 2', '90s'], ['Calf Raise', '4', '8', 'RIR 1', '60s']]],
      ['Upper Hypertrophy', [['Incline Dumbbell Press', '4', '8-12', 'RIR 1', '90s'], ['Seated Cable Row', '4', '8-12', 'RIR 1', '90s'], ['Lateral Raise', '4', '12-15', 'RIR 0-1', '45s'], ['Lat Pulldown', '3', '10-12', 'RIR 1', '90s'], ['Dips', '3', '10-12', 'RIR 1', '90s'], ['Hammer Curl', '3', '10-12', 'RIR 1', '45s']]],
      ['Lower Hypertrophy', [['Front Squat', '4', '8-10', 'RIR 2', '2 min'], ['Romanian Deadlift', '3', '10', 'RIR 2', '2 min'], ['Walking Lunge', '3', '12 each', 'RIR 1', '90s'], ['Leg Extension', '3', '12-15', 'RIR 0-1', '60s'], ['Leg Curl', '3', '12-15', 'RIR 0-1', '60s'], ['Calf Raise', '4', '12-15', 'RIR 1', '45s']]]
    ] },
  { id: 'lib-gg4', name: 'Glute Growth 4-Day', days: 4, goal: 'glutes', split: 'Glutes / Upper x2', level: 'Intermediate', weeks: '12',
    notes: `Glutes, Upper, rest, Glutes, Upper. Two hard glute days a week with full recovery between them.\n${PROGRESS}\n${RIR_NOTE}`,
    plan: [
      ['Glutes Heavy', [['Hip Thrust', '4', '6-8', 'RIR 1-2', '2-3 min', '1s squeeze at the top'], ['Romanian Deadlift', '4', '8', 'RIR 2', '2 min'], ['Bulgarian Split Squat', '3', '8-10 each', 'RIR 2', '90s'], ['Hip Abduction', '3', '15-20', 'RIR 0-1', '45s']]],
      ['Upper A', [['Lat Pulldown', '3', '10-12', 'RIR 1', '90s'], ['Dumbbell Shoulder Press', '3', '10', 'RIR 2', '90s'], ['Seated Cable Row', '3', '10-12', 'RIR 1', '60s'], ['Push-up', '3', 'AMRAP', 'RIR 1', '60s'], ['Lateral Raise', '3', '15', 'RIR 1', '45s'], ['Face Pull', '2', '15', '', '45s']]],
      ['Glutes Volume', [['Back Squat', '3', '8-10', 'RIR 2', '2 min'], ['B-Stance Hip Thrust', '3', '12 each', 'RIR 1', '90s'], ['Step-up', '3', '10 each', 'RIR 2', '60s', 'Drive through the heel'], ['Leg Curl', '3', '12', 'RIR 1', '60s'], ['Cable Kickback', '3', '15 each', '', '45s'], ['Back Extension', '3', '15', 'Glute bias', '60s']]],
      ['Upper B + Core', [['Incline Dumbbell Press', '3', '10', 'RIR 2', '90s'], ['Dumbbell Row', '3', '10 each', 'RIR 1', '60s'], ['Lateral Raise', '3', '15', 'RIR 1', '45s'], ['Bicep Curl', '2', '12', 'RIR 1', '45s'], ['Tricep Pushdown', '2', '12', 'RIR 1', '45s'], ['Pallof Press', '3', '10 each', '', '45s'], ['Hanging Leg Raise', '3', '10', '', '60s']]]
    ] },
  { id: 'lib-wl4', name: 'Weight Loss 4-Day: Upper / Lower + Conditioning', days: 4, goal: 'fatloss', split: 'Upper / Lower', level: 'All levels', weeks: '10',
    notes: `Strength work to hold on to muscle, with a short conditioning finisher each day.\nAim for 8-10k steps daily, a moderate calorie deficit and protein at every meal.\n${RIR_NOTE}`,
    plan: [
      ['Upper A', [['Dumbbell Bench Press', '3', '10', 'RIR 2', '90s'], ['Lat Pulldown', '3', '10-12', 'RIR 2', '60s'], ['Dumbbell Shoulder Press', '3', '10', 'RIR 2', '60s'], ['Seated Cable Row', '3', '12', 'RIR 2', '60s'], ['Assault Bike', '8', '20s hard / 40s easy', 'Hard effort', '', 'Finisher']]],
      ['Lower A', [['Goblet Squat', '3', '10', 'RIR 2', '90s'], ['Romanian Deadlift', '3', '10', 'RIR 2', '90s'], ['Walking Lunge', '3', '10 each', '', '60s'], ['Leg Curl', '3', '12', 'RIR 1', '60s'], ['Sled Push', '6', '20m', 'Moderate-heavy', '60s', 'Finisher']]],
      ['Upper B', [['Push-up', '3', 'AMRAP', 'RIR 1', '60s'], ['Dumbbell Row', '3', '10 each', 'RIR 2', '60s'], ['Lateral Raise', '3', '15', 'RIR 1', '45s'], ['Face Pull', '3', '15', '', '45s'], ['Rowing Machine', '1', '10 min', 'Steady pace', '', 'Finisher']]],
      ['Lower B', [['Trap Bar Deadlift', '3', '8', 'RIR 2', '2 min'], ['Step-up', '3', '10 each', '', '60s'], ['Hip Thrust', '3', '12', 'RIR 2', '60s'], ['Kettlebell Swing', '4', '15', '', '45s'], ['Farmer\'s Carry', '4', '30m', 'Heavy', '60s', 'Finisher']]]
    ] },

  /* ---------------- 5 DAYS ---------------- */
  { id: 'lib-bro5', name: 'Bro Split 5-Day', days: 5, goal: 'muscle', split: 'Bro split', level: 'Intermediate', weeks: '10',
    notes: `One muscle group per day, lots of volume. Chest, Back, Legs, Shoulders, Arms (e.g. Mon-Fri).\nTake every working set close to failure.\n${PROGRESS}\n${RIR_NOTE}`,
    plan: [
      ['Chest', [['Bench Press', '4', '6-8', 'RIR 2', '2-3 min'], ['Incline Dumbbell Press', '3', '8-10', 'RIR 1', '2 min'], ['Cable Fly', '3', '12-15', 'RIR 1', '60s'], ['Dips', '3', '8-12', 'RIR 1', '90s'], ['Push-up', '2', 'AMRAP', 'To failure', '60s', 'Burnout']]],
      ['Back', [['Deadlift', '3', '5', 'RIR 2', '3 min'], ['Pull-up', '4', '6-10', 'RIR 1', '2 min'], ['Barbell Row', '3', '8', 'RIR 2', '2 min'], ['Lat Pulldown', '3', '10-12', 'RIR 1', '90s'], ['Seated Cable Row', '3', '12', 'RIR 1', '60s'], ['Face Pull', '3', '15', '', '45s']]],
      ['Legs', [['Back Squat', '4', '6-8', 'RIR 2', '3 min'], ['Leg Press', '3', '10-12', 'RIR 1', '2 min'], ['Romanian Deadlift', '3', '8-10', 'RIR 2', '2 min'], ['Leg Extension', '3', '12-15', 'RIR 0-1', '60s'], ['Leg Curl', '3', '12', 'RIR 0-1', '60s'], ['Calf Raise', '4', '12-15', 'RIR 1', '45s']]],
      ['Shoulders', [['Overhead Press', '4', '6-8', 'RIR 2', '2-3 min'], ['Dumbbell Shoulder Press', '3', '10', 'RIR 1', '90s'], ['Lateral Raise', '4', '12-15', 'RIR 0-1', '45s'], ['Rear Delt Fly', '3', '15', 'RIR 1', '45s'], ['Shrug', '3', '12', 'RIR 1', '60s']]],
      ['Arms', [['Close-Grip Bench Press', '3', '8', 'RIR 2', '2 min'], ['Barbell Curl', '3', '8-10', 'RIR 1', '90s'], ['Skull Crusher', '3', '10', 'RIR 1', '60s'], ['Hammer Curl', '3', '12', 'RIR 1', '60s'], ['Tricep Pushdown', '3', '12-15', 'RIR 0-1', '45s'], ['Bicep Curl', '2', '15', 'To failure', '45s'], ['Cable Crunch', '3', '12', '', '45s']]]
    ] },
  { id: 'lib-pplul5', name: 'PPL + Upper / Lower 5-Day: Max Muscle', days: 5, goal: 'muscle', split: 'Push / Pull / Legs / Upper / Lower', level: 'Intermediate-Advanced', weeks: '10',
    notes: `Push, Pull, Legs, rest, Upper, Lower, rest. Hits everything twice a week in 5 sessions.\n${PROGRESS}\n${RIR_NOTE}`,
    plan: [
      ['Push', [['Bench Press', '4', '6-8', 'RIR 2', '2-3 min'], ['Overhead Press', '3', '8', 'RIR 2', '2 min'], ['Incline Dumbbell Press', '3', '10', 'RIR 1', '90s'], ['Lateral Raise', '4', '12-15', 'RIR 1', '45s'], ['Tricep Pushdown', '3', '10-12', 'RIR 1', '60s']]],
      ['Pull', [['Pull-up', '4', '6-10', 'RIR 1', '2 min'], ['Barbell Row', '3', '8', 'RIR 2', '2 min'], ['Seated Cable Row', '3', '10-12', 'RIR 1', '90s'], ['Face Pull', '3', '15', '', '45s'], ['Bicep Curl', '3', '10-12', 'RIR 1', '60s'], ['Hammer Curl', '2', '12', 'RIR 1', '45s']]],
      ['Legs', [['Back Squat', '4', '6-8', 'RIR 2', '3 min'], ['Romanian Deadlift', '3', '8-10', 'RIR 2', '2 min'], ['Leg Press', '3', '10-12', 'RIR 1', '90s'], ['Leg Curl', '3', '12', 'RIR 1', '60s'], ['Calf Raise', '4', '12-15', 'RIR 1', '45s']]],
      ['Upper', [['Incline Bench Press', '4', '6-8', 'RIR 2', '2-3 min'], ['Lat Pulldown', '4', '8-10', 'RIR 1', '90s'], ['Dumbbell Shoulder Press', '3', '10', 'RIR 1', '90s'], ['Dumbbell Row', '3', '10 each', 'RIR 1', '60s'], ['Lateral Raise', '3', '15', 'RIR 0-1', '45s'], ['Skull Crusher', '2', '10-12', 'RIR 1', '45s']]],
      ['Lower', [['Deadlift', '3', '5', 'RIR 2', '3 min'], ['Bulgarian Split Squat', '3', '8-10 each', 'RIR 2', '90s'], ['Hip Thrust', '3', '10', 'RIR 1', '90s'], ['Leg Extension', '3', '12-15', 'RIR 0-1', '60s'], ['Leg Curl', '3', '12', 'RIR 0-1', '60s'], ['Hanging Leg Raise', '3', '10', '', '60s']]]
    ] },
  { id: 'lib-gg5', name: 'Glute Growth 5-Day', days: 5, goal: 'glutes', split: '3 glute days + 2 upper', level: 'Intermediate-Advanced', weeks: '12',
    notes: `Three different glute days (heavy, hamstring focus, quad & pump) with two upper days between them.\nE.g. Mon glutes heavy, Tue upper push, Wed glutes & hams, Fri upper pull, Sat glutes & quads.\n${PROGRESS}\n${RIR_NOTE}`,
    plan: [
      ['Glutes Heavy', [['Hip Thrust', '4', '6-8', 'RIR 1-2', '2-3 min', '1s squeeze at the top'], ['Romanian Deadlift', '3', '8', 'RIR 2', '2 min'], ['Bulgarian Split Squat', '3', '8 each', 'RIR 2', '90s'], ['Hip Abduction', '3', '20', 'RIR 0-1', '45s']]],
      ['Upper Push + Core', [['Dumbbell Shoulder Press', '3', '10', 'RIR 2', '90s'], ['Incline Dumbbell Press', '3', '10', 'RIR 2', '90s'], ['Lateral Raise', '3', '15', 'RIR 1', '45s'], ['Tricep Pushdown', '3', '12', 'RIR 1', '45s'], ['Cable Crunch', '3', '12', '', '45s']]],
      ['Glutes & Hamstrings', [['Sumo Deadlift', '3', '6', 'RIR 2', '2-3 min'], ['Leg Curl', '4', '10-12', 'RIR 1', '60s'], ['B-Stance Hip Thrust', '3', '12 each', 'RIR 1', '90s'], ['Back Extension', '3', '15', 'Glute bias', '60s'], ['Cable Kickback', '3', '15 each', '', '45s']]],
      ['Upper Pull + Core', [['Lat Pulldown', '4', '10', 'RIR 1', '90s'], ['Seated Cable Row', '3', '12', 'RIR 1', '60s'], ['Dumbbell Row', '3', '10 each', 'RIR 1', '60s'], ['Face Pull', '3', '15', '', '45s'], ['Bicep Curl', '3', '12', 'RIR 1', '45s'], ['Plank', '3', '45s', '', '45s']]],
      ['Glutes & Quads Pump', [['Back Squat', '3', '8', 'RIR 2', '2 min'], ['Walking Lunge', '3', '12 each', 'RIR 1', '90s'], ['Leg Press', '3', '12', 'RIR 1', '90s', 'Feet high and wide for glutes'], ['Hip Abduction', '3', '20', 'RIR 0', '45s'], ['Glute Bridge', '2', '25', 'Bodyweight', '45s', 'Burnout finisher']]]
    ] },
  { id: 'lib-wl5', name: 'Weight Loss 5-Day', days: 5, goal: 'fatloss', split: 'Strength + conditioning', level: 'Intermediate', weeks: '10',
    notes: `Three strength days, one circuit and one low-intensity cardio day.\nCircuit: 40s work / 20s rest, 4 rounds, 2 min between rounds.\nAim for 8-10k steps daily, a moderate calorie deficit and protein at every meal.\n${RIR_NOTE}`,
    plan: [
      ['Strength A', [['Back Squat', '3', '8', 'RIR 2', '2 min'], ['Bench Press', '3', '8', 'RIR 2', '2 min'], ['Seated Cable Row', '3', '10-12', 'RIR 2', '90s'], ['Leg Curl', '3', '12', 'RIR 1', '60s'], ['Assault Bike', '8', '20s hard / 40s easy', 'Hard effort', '', 'Finisher']]],
      ['Circuit', [['Kettlebell Swing', '4', '40s', '', '20s'], ['Push-up', '4', '40s', '', '20s'], ['Goblet Squat', '4', '40s', '', '20s'], ['Dumbbell Row', '4', '40s', '', '20s'], ['Walking Lunge', '4', '40s', '', '20s'], ['Rowing Machine', '4', '40s', 'Hard', '2 min']]],
      ['Strength B', [['Trap Bar Deadlift', '3', '6-8', 'RIR 2', '2 min'], ['Overhead Press', '3', '8', 'RIR 2', '2 min'], ['Lat Pulldown', '3', '10-12', 'RIR 2', '90s'], ['Bulgarian Split Squat', '3', '10 each', 'RIR 2', '90s'], ['Sled Push', '6', '20m', 'Moderate-heavy', '60s', 'Finisher']]],
      ['Cardio + Core', [['Treadmill', '1', '30-40 min', 'Incline walk', '', 'Incline 8-12%, brisk pace'], ['Pallof Press', '3', '10 each', '', '45s'], ['Plank', '3', '45s', '', '45s'], ['Hanging Leg Raise', '3', '10', '', '60s']]],
      ['Strength C', [['Romanian Deadlift', '3', '10', 'RIR 2', '2 min'], ['Incline Dumbbell Press', '3', '10', 'RIR 2', '90s'], ['Dumbbell Row', '3', '10 each', 'RIR 2', '60s'], ['Hip Thrust', '3', '12', 'RIR 2', '90s'], ['Farmer\'s Carry', '4', '30m', 'Heavy', '60s', 'Finisher']]]
    ] },

  /* ---------------- 6 DAYS ---------------- */
  { id: 'lib-ppl6', name: 'Push Pull Legs 6-Day: Max Muscle', days: 6, goal: 'muscle', split: 'Push / Pull / Legs x2', level: 'Advanced', weeks: '10',
    notes: `PPL twice a week with one rest day. The A days are heavier, the B days are higher reps.\nOnly for clients who recover well and sleep 7+ hours.\n${PROGRESS}\n${RIR_NOTE}`,
    plan: [
      ['Push A', [['Bench Press', '4', '5-7', 'RIR 2', '3 min'], ['Overhead Press', '3', '6-8', 'RIR 2', '2 min'], ['Incline Dumbbell Press', '3', '8-10', 'RIR 1', '90s'], ['Lateral Raise', '3', '12-15', 'RIR 1', '45s'], ['Tricep Pushdown', '3', '10-12', 'RIR 1', '60s']]],
      ['Pull A', [['Deadlift', '3', '5', 'RIR 2', '3 min'], ['Pull-up', '4', '6-8', 'RIR 1', '2 min'], ['Barbell Row', '3', '8', 'RIR 2', '2 min'], ['Face Pull', '3', '15', '', '45s'], ['Barbell Curl', '3', '8-10', 'RIR 1', '60s']]],
      ['Legs A', [['Back Squat', '4', '5-7', 'RIR 2', '3 min'], ['Romanian Deadlift', '3', '8', 'RIR 2', '2 min'], ['Leg Press', '3', '10', 'RIR 1', '2 min'], ['Leg Curl', '3', '10-12', 'RIR 1', '60s'], ['Calf Raise', '4', '10-12', 'RIR 1', '45s']]],
      ['Push B', [['Incline Bench Press', '4', '8-10', 'RIR 1', '2 min'], ['Dumbbell Shoulder Press', '3', '10-12', 'RIR 1', '90s'], ['Cable Fly', '3', '12-15', 'RIR 0-1', '60s'], ['Lateral Raise', '4', '15-20', 'RIR 0-1', '45s'], ['Skull Crusher', '3', '12', 'RIR 1', '60s'], ['Dips', '2', 'AMRAP', 'RIR 1', '60s']]],
      ['Pull B', [['Lat Pulldown', '4', '10-12', 'RIR 1', '90s'], ['Seated Cable Row', '3', '10-12', 'RIR 1', '90s'], ['Dumbbell Row', '3', '10 each', 'RIR 1', '60s'], ['Rear Delt Fly', '3', '15', 'RIR 1', '45s'], ['Hammer Curl', '3', '12', 'RIR 1', '45s'], ['Bicep Curl', '2', '15', 'To failure', '45s']]],
      ['Legs B', [['Front Squat', '3', '8-10', 'RIR 2', '2 min'], ['Bulgarian Split Squat', '3', '10 each', 'RIR 1', '90s'], ['Hip Thrust', '3', '10-12', 'RIR 1', '90s'], ['Leg Extension', '3', '15', 'RIR 0-1', '60s'], ['Leg Curl', '3', '15', 'RIR 0-1', '60s'], ['Hanging Leg Raise', '3', '12', '', '60s']]]
    ] }
];

const GOALS = { muscle: 'Max muscle', glutes: 'Glute growth', fatloss: 'Weight loss', strength: 'Strength', general: 'General fitness' };
