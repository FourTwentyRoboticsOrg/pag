import { TutorialComponentItem, TutorialModule } from '../types';

export const BEGINNER_TUTORIAL_COMPONENTS: TutorialComponentItem[] = [
  {
    id: 'comp-1',
    name: 'Old Smartphone (Android or iPhone)',
    category: 'Household Found',
    estimatedCost: '$0 (Repurposed)',
    householdSource: 'Bottom of desk drawer, old upgrade device, or family spare',
    whyNeeded:
      'Acts as the robot’s main brain, camera sensor, Wi-Fi bridge, and AI vision processor. No Raspberry Pi or Arduino programming required.',
    isEssential: true,
  },
  {
    id: 'comp-2',
    name: 'Corrugated Cardboard or 1/2" PVC Pipe',
    category: 'Household Found',
    estimatedCost: '$0 (Recycled)',
    householdSource: 'Amazon delivery boxes, scrap garage pipe, or rigid foam board',
    whyNeeded:
      'Forms the structural chassis and motor mounting deck. Easy to cut with scissors or a utility knife without power tools.',
    isEssential: true,
  },
  {
    id: 'comp-3',
    name: 'Plastic Bottle Caps or Rubber Jar Bands',
    category: 'Household Found',
    estimatedCost: '$0 (Recycled)',
    householdSource: 'Recycling bin milk jugs or rubber bands from produce',
    whyNeeded:
      'Provides high-grip traction wheels or caster supports when paired with TT motor shafts.',
    isEssential: false,
  },
  {
    id: 'comp-4',
    name: '2x TT Hobby DC Gearhead Motors + Wheels',
    category: 'Affordable Electronics',
    estimatedCost: '$4.50',
    householdSource: 'Standard hobby robotics pack or salvaged from broken remote-control toys',
    whyNeeded:
      'Provides high-torque differential drive locomotion at 3V–6V without needing expensive stepper drivers.',
    isEssential: true,
  },
  {
    id: 'comp-5',
    name: 'L298N Dual H-Bridge Motor Driver Board',
    category: 'Affordable Electronics',
    estimatedCost: '$2.90',
    householdSource: 'Any online electronics retailer or local maker supply',
    whyNeeded:
      'Allows forward/reverse control of both wheels from your phone’s audio/USB-serial port without soldering.',
    isEssential: true,
  },
  {
    id: 'comp-6',
    name: '4x AA Battery Holder with On/Off Toggle Switch',
    category: 'Affordable Electronics',
    estimatedCost: '$1.80',
    householdSource: 'Standard AA alkaline or rechargeable NiMH batteries around the house',
    whyNeeded:
      'Delivers clean, safe 6V DC power directly to the motor driver without lithium-ion fire hazards.',
    isEssential: true,
  },
  {
    id: 'comp-7',
    name: 'Male-to-Female Jumper Wires (10-pack) or Twist Ties',
    category: 'Affordable Electronics',
    estimatedCost: '$1.50',
    householdSource: 'Breadboard wire set or stripped doorbell/speaker wire',
    whyNeeded:
      'Connects the motor tabs to the L298N screw terminals. No soldering iron required—just screw and clamp.',
    isEssential: true,
  },
  {
    id: 'comp-8',
    name: 'USB-to-Serial Adapter (or USB OTG Cable)',
    category: 'Optional Upgrade',
    estimatedCost: '$3.00',
    householdSource: 'Common USB-C to USB-A OTG adapter',
    whyNeeded:
      'Allows zero-latency serial communication between your smartphone AI browser app and the L298N motor controller.',
    isEssential: false,
  },
];

export const BEGINNER_TUTORIAL_MODULES: TutorialModule[] = [
  {
    id: 'mod-1',
    moduleNumber: 1,
    title: 'The People’s Chassis',
    subtitle: 'Building a Strong Frame from Household Cardboard & PVC',
    overview:
      'You do not need a 3D printer or aluminum extrusion. In this first module, you will measure, score, and assemble a rigid two-wheel differential drive chassis using recycled cardboard and common craft adhesives.',
    estimatedTime: '25 Minutes',
    costCategory: '$0.00 (100% Repurposed)',
    steps: [
      {
        stepNumber: 1,
        title: 'Trace & Score the Main Lower Deck',
        duration: '10 mins',
        objective: 'Create a flat 6-inch by 8-inch foundation for your motors and battery pack.',
        toolsNeeded: ['Ruler', 'Pencil', 'Scissors or Utility Knife'],
        partsUsed: ['Corrugated Cardboard Box (Double-wall preferred)'],
        instructions: [
          'Measure a 6 in × 8 in rectangle on a flat section of corrugated cardboard.',
          'Orient the cardboard flutes lengthwise so the chassis resists bending under motor torque.',
          'Score lightly along the 1-inch outer margin to fold up vertical side-walls for extra structural rigidity.',
          'Verify that both side-walls stand at 90 degrees and secure corners with masking tape or hot glue.',
        ],
        diagramTitle: 'Chassis Geometry & Flute Orientation',
        diagramDescription:
          'Diagram showing cardboard flute direction running from front-to-back with 1-inch reinforced side-walls.',
        diagramType: 'chassis',
        proTip:
          'If your cardboard feels flimsy, glue two layers together with the flutes running perpendicular to each other for plywood-like strength.',
        videoLinkText: 'Watch 2-Minute Chassis Scoring Demo',
        videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      },
      {
        stepNumber: 2,
        title: 'Mounting the TT DC Gear Motors',
        duration: '15 mins',
        objective: 'Attach both left and right drive motors symmetrically without drilling.',
        toolsNeeded: ['Heavy-Duty Double-Sided Tape or Zip Ties', 'Awl or Pen tip'],
        partsUsed: ['2x TT Hobby Motors', 'Chassis Deck'],
        instructions: [
          'Align one TT motor on the left rear edge of the chassis so the wheel shaft protrudes 0.5 inches past the side wall.',
          'Use an awl or pen tip to poke two small holes on either side of the motor body through the cardboard.',
          'Thread a plastic zip tie through the bottom, over the motor body, and pull tight until rigid.',
          'Repeat symmetrically on the right side and snap the two high-grip plastic wheels onto the shafts.',
        ],
        diagramTitle: 'Symmetrical Zip-Tie Motor Anchor',
        diagramDescription:
          'Cross-section schematic showing zip ties clamping the TT gearheads firmly against the bottom cardboard deck.',
        diagramType: 'chassis',
        proTip:
          'Ensure both motors are parallel. Even a 5-degree tilt will cause your robot to veer left or right during forward travel.',
        videoLinkText: 'Watch Motor Alignment & Balance Guide',
        videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      },
    ],
  },
  {
    id: 'mod-2',
    moduleNumber: 2,
    title: 'Solderless Motor & Battery Wiring',
    subtitle: 'Safe 6V Power & Motor Driver Connections',
    overview:
      'No soldering iron required! Using standard screw terminals on the L298N motor driver board and clamp-on jumper wires, you will wire both wheels and the AA battery pack safely in under 15 minutes.',
    estimatedTime: '15 Minutes',
    costCategory: '$9.20 (Affordable Electronics)',
    steps: [
      {
        stepNumber: 1,
        title: 'Screw Motor Wires into OUT1, OUT2, OUT3 & OUT4',
        duration: '8 mins',
        objective: 'Connect left motor to channel A and right motor to channel B.',
        toolsNeeded: ['Small Flathead or Phillips Screwdriver'],
        partsUsed: ['L298N Motor Driver', '4x Male-to-Female Wires', 'TT Motors'],
        instructions: [
          'Strip 1/4 inch of insulation from the motor wires (or insert pre-crimped jumper pins).',
          'Insert the left motor’s red and black wires into the OUT1 and OUT2 screw terminals on the L298N board.',
          'Tighten the terminal screws snugly—tug gently on each wire to confirm it cannot pull loose.',
          'Insert the right motor’s wires into OUT3 and OUT4 on the opposite side of the driver board.',
        ],
        diagramTitle: 'L298N Channel A & Channel B Terminal Map',
        diagramDescription:
          'Clear color-coded diagram mapping Left Motor -> OUT1/OUT2 and Right Motor -> OUT3/OUT4.',
        diagramType: 'wiring',
        proTip:
          'If a wheel spins backward during testing, simply swap its two wires in the screw terminal—no reprogramming needed!',
        videoLinkText: 'Watch Zero-Solder Screw Terminal Walkthrough',
        videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      },
      {
        stepNumber: 2,
        title: 'Connecting the 6V AA Battery Pack',
        duration: '7 mins',
        objective: 'Power the driver board safely without risk of short-circuits.',
        toolsNeeded: ['Screwdriver'],
        partsUsed: ['4x AA Battery Holder with Toggle Switch', 'L298N Driver'],
        instructions: [
          'Ensure the battery pack toggle switch is in the OFF position before inserting AA batteries.',
          'Connect the red (+) wire from the battery pack into the terminal marked "+12V" (it safely accepts 6V–12V).',
          'Connect the black (-) ground wire into the center terminal marked "GND".',
          'Check that no loose wire strands touch adjacent terminals. Flip the toggle switch ON; the red power LED on the L298N should illuminate brightly.',
        ],
        diagramTitle: '6V Battery to L298N Power Schematic',
        diagramDescription:
          'Schematic showing Red wire -> +12V Terminal, Black wire -> GND Terminal, with safety toggle switch.',
        diagramType: 'schematic',
        proTip:
          'Always use alkaline or NiMH AA batteries for beginners. Never use unpackaged loose lithium cells without a battery management system (BMS).',
        videoLinkText: 'Watch Battery Safety & LED Verification',
        videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      },
    ],
  },
  {
    id: 'mod-3',
    moduleNumber: 3,
    title: 'The Smartphone Brain & AI Vision',
    subtitle: 'Turning an Old Android/iPhone into an Autonomous Controller',
    overview:
      'Traditional robots require complex C++ code on microcontrollers. By mounting a repurposed smartphone to your chassis, you gain a 1080p camera, Wi-Fi, microphone, and direct Gemini AI visual reasoning instantly.',
    estimatedTime: '20 Minutes',
    costCategory: '$0.00 (Repurposed Smartphone)',
    steps: [
      {
        stepNumber: 1,
        title: 'Mounting & Angling the Phone Cradle',
        duration: '10 mins',
        objective: 'Secure the smartphone at a 15-degree downward tilt to observe the floor and obstacles.',
        toolsNeeded: ['Rubber Bands or Cardboard Phone Wedge'],
        partsUsed: ['Old Smartphone', 'Chassis Deck'],
        instructions: [
          'Cut a triangular cardboard wedge with a 15-degree slant and glue it to the front-center of your chassis.',
          'Rest your smartphone against the wedge with the rear camera lens facing forward and unobstructed.',
          'Wrap two high-tension rubber bands around the chassis and phone to hold it firmly against vibration.',
          'Open the phone camera app to verify that both the floor 2 feet ahead and the horizon are visible in frame.',
        ],
        diagramTitle: '15-Degree Forward Vision Geometry',
        diagramDescription:
          'Side-view diagram illustrating optical field-of-view capturing both immediate ground obstacles and forward path.',
        diagramType: 'ai_brain',
        proTip:
          'Set your phone display auto-lock to "Never" or "Keep Awake while Charging" so the camera stream does not sleep during operation.',
        videoLinkText: 'Watch Cardboard Phone Wedge Assembly',
        videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      },
      {
        stepNumber: 2,
        title: 'Connecting Phone to L298N via USB-OTG or Web Bluetooth',
        duration: '10 mins',
        objective: 'Enable your smartphone browser to send steering commands to the motor driver.',
        toolsNeeded: ['USB-C to USB-A OTG Cable or Web-Serial Adapter'],
        partsUsed: ['Smartphone', 'USB Serial Cable', 'L298N Driver IN1-IN4 Pins'],
        instructions: [
          'Plug the USB-OTG adapter into your smartphone’s charging port.',
          'Connect the 4 control header pins (IN1, IN2, IN3, IN4) from the L298N driver to the USB serial interface lines.',
          'Open the 420 Robotics Web Controller in Chrome or Edge on your phone and tap "Connect Robot Hardware".',
          'Tap "Test Left Wheel" and "Test Right Wheel" on screen—your phone will now pulse signals directly to the motors!',
        ],
        diagramTitle: 'USB-OTG to Motor Driver Control Bridge',
        diagramDescription:
          'Data flow diagram showing Browser WebSerial API -> OTG Cable -> IN1/IN2/IN3/IN4 Logic Pins.',
        diagramType: 'ai_brain',
        proTip:
          'No app store installation required—our open-source Progressive Web App (PWA) runs directly inside any standard mobile browser.',
        videoLinkText: 'Watch One-Click WebSerial Pairing Demo',
        videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      },
    ],
  },
  {
    id: 'mod-4',
    moduleNumber: 4,
    title: 'First Yard Patrol & AI Obstacle Test',
    subtitle: 'Calibrating Speed, Turning Radius & Voice Commands',
    overview:
      'Now that your robot is wired and powered, let’s run your first autonomous test drive! You will use Gemini AI to recognize obstacles (like garden pots or pets) and steer safely around them.',
    estimatedTime: '15 Minutes',
    costCategory: '$0.00 (Ready to Drive)',
    steps: [
      {
        stepNumber: 1,
        title: 'Perform the 360-Degree Spin Calibration',
        duration: '7 mins',
        objective: 'Verify equal motor torque and calibrate turning duration.',
        toolsNeeded: ['Smooth Floor or Driveway Area'],
        partsUsed: ['Completed Robot Assembly'],
        instructions: [
          'Place your robot on a clean, level surface with at least 4 feet of clearance in all directions.',
          'Turn on the AA battery toggle switch and open the 420 Robotics Chief Engineer tab on your phone.',
          'Press "Calibrate Spin Right"—the left wheel will drive forward while the right wheel reverses.',
          'Note the time in seconds required for a full 360-degree turn (typically 1.4 to 1.8 seconds).',
        ],
        diagramTitle: 'Zero-Radius Differential Turn Vector',
        diagramDescription:
          'Overhead schematic showing counter-rotating wheels producing a precise on-the-spot pivot turn.',
        diagramType: 'test_run',
        proTip:
          'If one wheel turns faster than the other on carpet, use the "Motor Trim Slider" in the settings to equalize power.',
        videoLinkText: 'Watch 360 Spin & Torque Balancing Guide',
        videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      },
      {
        stepNumber: 2,
        title: 'Activate AI Obstacle Avoidance & Voice Patrol',
        duration: '8 mins',
        objective: 'Let Gemini vision detect household objects and command evasive maneuvers.',
        toolsNeeded: ['Everyday obstacle (shoe, cardboard box, flowerpot)'],
        partsUsed: ['Completed Robot Assembly', 'Gemini Vision Mode'],
        instructions: [
          'Place a shoe or box 3 feet in front of your robot.',
          'In the studio app, tap "Start AI Vision Patrol Mode".',
          'Watch as the camera detects the obstacle, draws a green bounding box around it, and says: "Obstacle detected ahead. Executing 45-degree right avoidance maneuver."',
          'Celebrate! You have built a functional AI-vision robotics rover for less than $20.',
        ],
        diagramTitle: 'AI Vision Patrol & Avoidance Loop',
        diagramDescription:
          'Flowchart showing Camera Frame capture -> Gemini Analysis -> Turn Decision -> Safe Forward Patrol.',
        diagramType: 'test_run',
        proTip:
          'You can ask the Chief Engineer AI any question during patrol, such as "How can I add a solar charging roof to this rover?"',
        videoLinkText: 'Watch First AI Yard Patrol Celebration',
        videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      },
    ],
  },
];
