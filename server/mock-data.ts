/**
 * MOCK DATA MODULE
 * ----------------
 * Temporary mock responses for external SAAS SOAP API calls.
 * Set USE_MOCK_DATA = true to bypass real API calls.
 *
 * Affected endpoints:
 *   GET /api/bus/sources
 *   GET /api/bus/destinations
 *   GET /api/bus/search
 *
 * Remove this file and the USE_MOCK_DATA flag once the external APIs are stable.
 */

export const USE_MOCK_DATA = true;

// ---------------------------------------------------------------------------
// SOURCES — Indian cities available as origin
// ---------------------------------------------------------------------------
export const MOCK_SOURCES: Array<{ id: string; name: string }> = [
  { id: "1",  name: "Mumbai" },
  { id: "2",  name: "Delhi" },
  { id: "3",  name: "Bangalore" },
  { id: "4",  name: "Chennai" },
  { id: "5",  name: "Hyderabad" },
  { id: "6",  name: "Pune" },
  { id: "7",  name: "Ahmedabad" },
  { id: "8",  name: "Kolkata" },
  { id: "9",  name: "Jaipur" },
  { id: "10", name: "Surat" },
  { id: "11", name: "Nagpur" },
  { id: "12", name: "Indore" },
  { id: "13", name: "Bhopal" },
  { id: "14", name: "Coimbatore" },
  { id: "15", name: "Kochi" },
  { id: "16", name: "Vijayawada" },
  { id: "17", name: "Nashik" },
  { id: "18", name: "Aurangabad" },
  { id: "19", name: "Vadodara" },
  { id: "20", name: "Rajkot" },
];

// ---------------------------------------------------------------------------
// DESTINATIONS — destinations per source (keyed by source id)
// ---------------------------------------------------------------------------

/** Return destinations available from a given source city */
export function getMockDestinations(sourceId: string): Array<{ id: string; name: string }> {
  // All cities except the source itself can be a destination
  return MOCK_SOURCES.filter((c) => c.id !== sourceId);
}

// ---------------------------------------------------------------------------
// ROUTES — realistic bus route objects that mirror the real SOAP response
// ---------------------------------------------------------------------------

function futureDate(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

function expiryDate(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

const BOARDING_POINTS_MUM = "Dadar Bus Depot|Andheri Metro Station|Borivali Bus Depot";
const BOARDING_POINTS_DL  = "ISBT Kashmere Gate|Anand Vihar Terminal|Dhaula Kuan";
const BOARDING_POINTS_BLR = "Majestic Bus Terminal|Electronic City Toll|Silk Board Junction";
const BOARDING_POINTS_HYD = "Mahatma Gandhi Bus Stand|Uppal X Roads|LB Nagar";
const BOARDING_POINTS_PUN = "Shivajinagar Bus Stand|Wakad Bridge|Hinjewadi Phase 1";

const DROPPING_POINTS_DL  = "Dhaula Kuan|Anand Vihar Terminal|ISBT Kashmere Gate";
const DROPPING_POINTS_MUM = "Borivali Bus Depot|Andheri Metro Station|Dadar Bus Depot";
const DROPPING_POINTS_BLR = "Silk Board Junction|Electronic City Toll|Majestic Bus Terminal";
const DROPPING_POINTS_HYD = "LB Nagar|Uppal X Roads|Mahatma Gandhi Bus Stand";
const DROPPING_POINTS_PUN = "Hinjewadi Phase 1|Wakad Bridge|Shivajinagar Bus Stand";

/** Build a single mock route object matching the real API shape */
function makeRoute(overrides: Partial<ReturnType<typeof baseRoute>>): ReturnType<typeof baseRoute> {
  return { ...baseRoute(), ...overrides };
}

function baseRoute() {
  return {
    companyId:           "101",
    companyName:         "Offbus Travels",
    fromCityId:          "1",
    fromCityName:        "Mumbai",
    toCityId:            "2",
    toCityName:          "Delhi",
    routeId:             "R001",
    routeTimeId:         "RT001",
    routeName:           "Mumbai - Delhi Express",
    routeTime:           "21:00",
    kilometer:           "1400",
    cityTime:            "21:00",
    arrivalTime:         "15:00",
    busType:             "AC",
    busTypeName:         "Volvo Multi-Axle A/C Sleeper (2+1)",
    bookingDate:         futureDate(1),
    arrangementId:       "AR001",
    arrangementName:     "2+1 Sleeper",
    acSeatRate:          "0",
    acSleeperRate:       "1400",
    acSlumberRate:       "0",
    nonAcSeatRate:       "0",
    nonAcSleeperRate:    "0",
    nonAcSlumberRate:    "0",
    boardingPoints:      BOARDING_POINTS_MUM,
    droppingPoints:      DROPPING_POINTS_DL,
    emptySeats:          "24",
    referenceNumber:     "REF001",
    acSeatServiceTax:    "0",
    acSlpServiceTax:     "5",
    acSlmbServiceTax:    "0",
    nonAcSeatServiceTax: "0",
    nonAcSlpServiceTax:  "0",
    nonAcSlmbServiceTax: "0",
    acSeatSurcharges:    "0",
    acSlpSurcharges:     "50",
    acSlmbSurcharges:    "0",
    nonAcSeatSurcharges: "0",
    nonAcSlpSurcharges:  "0",
    nonAcSlmbSurcharges: "0",
    approxArrival:       "15:00",
    isApiCommission:     "0",
    cityTime24:          "21:00",
    busSeatType:         "Sleeper",
    discountType:        "Percentage",
    discountRate:        "10",
    allowReSchedule:     "1",
    reScheduleCharge:    "100",
    stopReScheduleMinutes: "120",
    reScheduleChargeType:  "Fixed",
    isSocialDistanceMaintain: "0",
    routeAmenities: [
      { id: "1", name: "Blanket",    description: "Complimentary blanket" },
      { id: "2", name: "Water",      description: "Mineral water bottle" },
      { id: "3", name: "Charging",   description: "Mobile charging point" },
      { id: "4", name: "Wi-Fi",      description: "Onboard Wi-Fi" },
    ],
  };
}

/** Generate mock search results for any from/to combination */
export function getMockRoutes(fromId: string, toId: string, travelDate: string): Array<any> {
  const fromCity = MOCK_SOURCES.find((c) => c.id === fromId);
  const toCity   = MOCK_SOURCES.find((c) => c.id === toId);

  const fromName = fromCity?.name ?? `City ${fromId}`;
  const toName   = toCity?.name   ?? `City ${toId}`;

  return [
    makeRoute({
      companyId:        "101",
      companyName:      "Offbus Express",
      fromCityId:       fromId,
      fromCityName:     fromName,
      toCityId:         toId,
      toCityName:       toName,
      routeId:          "R001",
      routeTimeId:      "RT001",
      routeName:        `${fromName} - ${toName} Express`,
      routeTime:        "21:00",
      arrivalTime:      "14:00",
      busType:          "AC",
      busTypeName:      "Volvo Multi-Axle A/C Sleeper (2+1)",
      bookingDate:      travelDate,
      arrangementName:  "2+1 AC Sleeper",
      acSleeperRate:    "1400",
      emptySeats:       "24",
      referenceNumber:  "REF001",
      boardingPoints:   BOARDING_POINTS_MUM,
      droppingPoints:   DROPPING_POINTS_DL,
      discountType:     "Percentage",
      discountRate:     "10",
      routeAmenities: [
        { id: "1", name: "Blanket",   description: "Complimentary blanket" },
        { id: "2", name: "Water",     description: "Mineral water bottle" },
        { id: "3", name: "Charging",  description: "Mobile charging point" },
        { id: "4", name: "Wi-Fi",     description: "Onboard Wi-Fi" },
      ],
    }),
    makeRoute({
      companyId:        "102",
      companyName:      "Royal Travels",
      fromCityId:       fromId,
      fromCityName:     fromName,
      toCityId:         toId,
      toCityName:       toName,
      routeId:          "R002",
      routeTimeId:      "RT002",
      routeName:        `${fromName} - ${toName} Royal Coach`,
      routeTime:        "20:30",
      arrivalTime:      "13:30",
      busType:          "AC",
      busTypeName:      "Mercedes Multi-Axle A/C Sleeper (2+1)",
      bookingDate:      travelDate,
      arrangementName:  "2+1 AC Sleeper (Premium)",
      acSleeperRate:    "1700",
      emptySeats:       "14",
      referenceNumber:  "REF002",
      boardingPoints:   BOARDING_POINTS_MUM,
      droppingPoints:   DROPPING_POINTS_DL,
      discountType:     "Percentage",
      discountRate:     "5",
      routeAmenities: [
        { id: "1", name: "Blanket",    description: "Complimentary blanket" },
        { id: "2", name: "Water",      description: "Mineral water bottle" },
        { id: "3", name: "Charging",   description: "Mobile charging point" },
        { id: "4", name: "Wi-Fi",      description: "Onboard Wi-Fi" },
        { id: "5", name: "Snacks",     description: "Complimentary snacks" },
        { id: "6", name: "Pillow",     description: "Neck pillow" },
      ],
    }),
    makeRoute({
      companyId:        "103",
      companyName:      "Skyline Coaches",
      fromCityId:       fromId,
      fromCityName:     fromName,
      toCityId:         toId,
      toCityName:       toName,
      routeId:          "R003",
      routeTimeId:      "RT003",
      routeName:        `${fromName} - ${toName} Skyline Deluxe`,
      routeTime:        "22:15",
      arrivalTime:      "15:30",
      busType:          "AC",
      busTypeName:      "Volvo A/C Seater (2+2)",
      bookingDate:      travelDate,
      arrangementName:  "2+2 AC Seater",
      acSeatRate:       "900",
      acSleeperRate:    "0",
      emptySeats:       "31",
      referenceNumber:  "REF003",
      boardingPoints:   BOARDING_POINTS_MUM,
      droppingPoints:   DROPPING_POINTS_DL,
      discountType:     "Fixed",
      discountRate:     "100",
      busSeatType:      "Seater",
      routeAmenities: [
        { id: "1", name: "Water",    description: "Mineral water bottle" },
        { id: "2", name: "Charging", description: "Mobile charging point" },
      ],
    }),
    makeRoute({
      companyId:        "104",
      companyName:      "Blue Hills Travels",
      fromCityId:       fromId,
      fromCityName:     fromName,
      toCityId:         toId,
      toCityName:       toName,
      routeId:          "R004",
      routeTimeId:      "RT004",
      routeName:        `${fromName} - ${toName} Night Rider`,
      routeTime:        "23:00",
      arrivalTime:      "16:00",
      busType:          "NON-AC",
      busTypeName:      "Non-AC Sleeper (2+1)",
      bookingDate:      travelDate,
      arrangementName:  "2+1 Non-AC Sleeper",
      acSleeperRate:    "0",
      nonAcSleeperRate: "650",
      emptySeats:       "18",
      referenceNumber:  "REF004",
      boardingPoints:   BOARDING_POINTS_MUM,
      droppingPoints:   DROPPING_POINTS_DL,
      discountType:     "Fixed",
      discountRate:     "50",
      busSeatType:      "Sleeper",
      routeAmenities: [
        { id: "1", name: "Water", description: "Mineral water bottle" },
      ],
    }),
    makeRoute({
      companyId:        "105",
      companyName:      "Green Line Bus",
      fromCityId:       fromId,
      fromCityName:     fromName,
      toCityId:         toId,
      toCityName:       toName,
      routeId:          "R005",
      routeTimeId:      "RT005",
      routeName:        `${fromName} - ${toName} Green Express`,
      routeTime:        "19:45",
      arrivalTime:      "12:30",
      busType:          "AC",
      busTypeName:      "Volvo A/C Semi-Sleeper (2+2)",
      bookingDate:      travelDate,
      arrangementName:  "2+2 AC Semi-Sleeper",
      acSeatRate:       "1100",
      emptySeats:       "8",
      referenceNumber:  "REF005",
      boardingPoints:   BOARDING_POINTS_MUM,
      droppingPoints:   DROPPING_POINTS_DL,
      discountType:     "Percentage",
      discountRate:     "15",
      busSeatType:      "Seater",
      routeAmenities: [
        { id: "1", name: "Water",    description: "Mineral water bottle" },
        { id: "2", name: "Charging", description: "Mobile charging point" },
        { id: "3", name: "Wi-Fi",    description: "Onboard Wi-Fi" },
      ],
    }),
  ];
}

// ---------------------------------------------------------------------------
// COUPONS
// ---------------------------------------------------------------------------
export const MOCK_COUPONS: Array<{
  code: string;
  description: string;
  discountType: string;
  discountValue: number;
  expiryDate: string;
}> = [
  {
    code:          "OFFBUS10",
    description:   "Get 10% off on all AC Sleeper buses",
    discountType:  "Percentage",
    discountValue: 10,
    expiryDate:    expiryDate(60),
  },
  {
    code:          "FLAT200",
    description:   "Flat ₹200 off on bookings above ₹1000",
    discountType:  "Fixed",
    discountValue: 200,
    expiryDate:    expiryDate(30),
  },
  {
    code:          "NEWUSER15",
    description:   "15% off for first-time users",
    discountType:  "Percentage",
    discountValue: 15,
    expiryDate:    expiryDate(90),
  },
  {
    code:          "MONSOON50",
    description:   "Flat ₹50 off – Monsoon special",
    discountType:  "Fixed",
    discountValue: 50,
    expiryDate:    expiryDate(14),
  },
];
