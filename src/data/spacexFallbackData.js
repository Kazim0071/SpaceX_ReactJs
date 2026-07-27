// fallback SpaceX Data when the API is down or returns errors
export const spacexFallbackData = {
  company: {
    founded: 2002,
    founder: "Elon Musk",
    employees: 12000,
    vehicles: 3,
    launch_sites: 3,
    test_sites: 3,
    valuation: 180000000000,
    headquarters: {
      address: "1 Rocket Road",
      city: "Hawthorne",
      state: "California"
    },
    links: {
      website: "https://www.spacex.com",
      flickr: "https://www.flickr.com/photos/spacex",
      twitter: "https://twitter.com/spacex",
      elon_twitter: "https://twitter.com/elonmusk"
    },
    summary: "SpaceX designs, manufactures and launches advanced rockets and spacecraft. The company was founded in 2002 to revolutionize space technology, with the ultimate goal of enabling people to live on other planets."
  },

  capsules: [
    {
      id: "5e9e2c5c56113885b5b5c77a",
      type: "Dragon 1.0",
      serial: "C101",
      reuse_count: 0,
      water_landings: 1,
      land_landings: 0,
      last_update: "Reentered after successful orbital test flight",
      launches: ["5eb87cdeffd86e000604b32d"],
      status: "retired"
    },
    {
      id: "5e9e2c5c561138aa93b5c77b",
      type: "Dragon 1.1",
      serial: "C102",
      reuse_count: 1,
      water_landings: 2,
      land_landings: 0,
      last_update: "First Dragon spacecraft to successfully fly to the ISS",
      launches: ["5eb87cdfffd86e000604b330", "5eb87ce1ffd86e000604b333"],
      status: "active"
    }
  ],

  cores: [
    {
      id: "5e9e289df35918033d3b2623",
      serial: "B1046",
      reuse_count: 3,
      rtls_landings: 1,
      asds_landings: 2,
      last_update: "First Block 5 core. Expended during In-Flight Abort Test.",
      launches: ["5eb87d1dffd86e000604b360", "5eb87d26ffd86e000604b361", "5eb87d2efffd86e000604b362"],
      status: "expended"
    },
    {
      id: "5e9e28a6f35918c0803b265c",
      serial: "B1058",
      reuse_count: 18,
      rtls_landings: 0,
      asds_landings: 18,
      last_update: "Flew NASA's Demo-2, expired during ocean transport due to heavy winds.",
      launches: ["5eb87d46ffd86e000604b382", "5eb87d4dffd86e000604b383"],
      status: "lost"
    }
  ],

  crew: [
    {
      id: "5ebf715827e0580006e2e324",
      name: "Douglas Hurley",
      agency: "NASA",
      image: "https://i.imgur.com/89SBy9b.png",
      status: "active",
      launches: ["5eb87d46ffd86e000604b382"],
      wikipedia: "https://en.wikipedia.org/wiki/Douglas_G._Hurley"
    },
    {
      id: "5ebf715f27e0580006e2e325",
      name: "Robert Behnken",
      agency: "NASA",
      image: "https://i.imgur.com/7gK799m.png",
      status: "active",
      launches: ["5eb87d46ffd86e000604b382"],
      wikipedia: "https://en.wikipedia.org/wiki/Robert_L._Behnken"
    }
  ],

  dragons: [
    {
      id: "5e9d0587edd0e10400f446a7",
      name: "Dragon 1",
      type: "capsule",
      active: true,
      crew_capacity: 0,
      first_flight: "2010-12-08",
      description: "Dragon is a free-flying spacecraft designed to deliver both cargo and crew to orbiting destinations. Dragon made history in 2012 when it became the first commercial spacecraft in history to deliver cargo to the International Space Station and safely return cargo to Earth.",
      wikipedia: "https://en.wikipedia.org/wiki/SpaceX_Dragon",
      flickr_images: [
        "https://farm9.staticflickr.com/8578/16516327152_bc62eb53e7_b.jpg",
        "https://farm8.staticflickr.com/7292/16301389020_db22919323_b.jpg"
      ],
      dry_mass_kg: 4200,
      dry_mass_lb: 9300,
      heat_shield: {
        material: "PICA-X",
        size_meters: 3.6,
        temp_degrees: 3000,
        dev_partner: "NASA"
      },
      launch_payload_mass: {
        kg: 6000,
        lb: 13228
      },
      launch_payload_vol: {
        cubic_meters: 25,
        cubic_feet: 883
      },
      return_payload_mass: {
        kg: 3000,
        lb: 6614
      },
      return_payload_vol: {
        cubic_meters: 14,
        cubic_feet: 494
      },
      pressurized_capsule: {
        payload_volume: {
          cubic_meters: 11,
          cubic_feet: 388
        }
      },
      trunk: {
        trunk_volume: {
          cubic_meters: 14,
          cubic_feet: 494
        }
      },
      height_w_trunk: {
        meters: 7.2,
        feet: 23.6
      },
      diameter: {
        meters: 3.7,
        feet: 12
      }
    }
  ],

  landpads: [
    {
      id: "5e9e3032c1043f63570368bc",
      name: "LZ-1",
      full_name: "Landing Zone 1",
      type: "RTLS",
      status: "active",
      locality: "Cape Canaveral",
      region: "Florida",
      latitude: 28.485833,
      longitude: -80.544444,
      landing_attempts: 21,
      landing_successes: 21,
      wikipedia: "https://en.wikipedia.org/wiki/Landing_Zones_1_and_2",
      details: "SpaceX's first land landing pad, constructed on the site of Launch Complex 13 at Cape Canaveral."
    },
    {
      id: "5e9e3032c1043f7c7f0368be",
      name: "OCISLY",
      full_name: "Of Course I Still Love You",
      type: "ASDS",
      status: "active",
      locality: "Port of Los Angeles",
      region: "California",
      latitude: 33.711832,
      longitude: -118.251911,
      landing_attempts: 50,
      landing_successes: 45,
      wikipedia: "https://en.wikipedia.org/wiki/Autonomous_spaceport_drone_ship",
      details: "Autonomous spaceport drone ship operated by SpaceX in the Pacific and Atlantic oceans."
    }
  ],

  launches: [
    {
      id: "5eb87cd9ffd86e000604b32a",
      flight_number: 1,
      name: "FalconSat",
      date_utc: "2006-03-24T22:30:00.000Z",
      date_local: "2006-03-25T10:30:00+12:00",
      details: "Engine failure at 33 seconds and loss of vehicle",
      success: false,
      upcoming: false,
      rocket: "5e9d0d95edd0e13709f446f7",
      failures: [{ time: 33, altitude: null, reason: "merlin engine lox leak" }],
      fairings: { reused: false, recovery_attempt: false, recovered: false, ships: [] },
      crew: [],
      ships: [],
      capsules: [],
      payloads: ["5eb0e4b5b6c3bb0006eeb1e1"],
      launchpad: "5e9e4502f5090995de566f86",
      links: {
        patch: {
          small: "https://images2.imgbox.com/3c/0e/T80FiCH2_o.png",
          large: "https://images2.imgbox.com/40/e3/G9Mc08Fc_o.png"
        },
        reddit: { campaign: null, launch: null, media: null, recovery: null },
        flickr: { small: [], original: [] },
        presskit: null,
        webcast: "https://www.youtube.com/watch?v=0a_00nF_Yg0",
        youtube_id: "0a_00nF_Yg0",
        article: "https://www.space.com/2196-spacex-inaugural-falcon-1-rocket-lost-launch.html",
        wikipedia: "https://en.wikipedia.org/wiki/Falcon_1"
      }
    },
    {
      id: "5eb87cdaffd86e000604b32b",
      flight_number: 2,
      name: "DemoSat",
      date_utc: "2007-03-21T01:10:00.000Z",
      date_local: "2007-03-21T13:10:00+12:00",
      details: "Successful first-stage burn and transition to second stage, but engine shutdown at t+7 min 30 s",
      success: false,
      upcoming: false,
      rocket: "5e9d0d95edd0e13709f446f7",
      failures: [{ time: 450, altitude: null, reason: "harmonic oscillation in second stage" }],
      fairings: { reused: false, recovery_attempt: false, recovered: false, ships: [] },
      crew: [],
      ships: [],
      capsules: [],
      payloads: ["5eb0e4b6b6c3bb0006eeb1e2"],
      launchpad: "5e9e4502f5090995de566f86",
      links: {
        patch: {
          small: "https://images2.imgbox.com/4f/e3/I0lkuZ2e_o.png",
          large: "https://images2.imgbox.com/be/e7/iNqsqr0D_o.png"
        },
        reddit: { campaign: null, launch: null, media: null, recovery: null },
        flickr: { small: [], original: [] },
        presskit: null,
        webcast: "https://www.youtube.com/watch?v=Lk4zQ2wP-Nc",
        youtube_id: "Lk4zQ2wP-Nc",
        article: "https://www.space.com/3590-spacex-falcon-1-rocket-fails-reach-orbit.html",
        wikipedia: "https://en.wikipedia.org/wiki/Falcon_1"
      }
    }
  ],

  launchpads: [
    {
      id: "5e9e4501f509094ba4566f84",
      name: "VAFB SLC 4E",
      full_name: "Vandenberg Space Force Base Space Launch Complex 4E",
      locality: "Vandenberg Space Force Base",
      region: "California",
      latitude: 34.632093,
      longitude: -120.610829,
      launch_attempts: 93,
      launch_successes: 92,
      wikipedia: "https://en.wikipedia.org/wiki/Vandenberg_Space_Launch_Complex_4",
      details: "SpaceX's west coast launch pad used for polar orbit launches.",
      status: "active",
      timezone: "America/Los_Angeles",
      rockets: ["5e9d0d95edd0e13b77f446f8"]
    },
    {
      id: "5e9e4502f509094188566f88",
      name: "KSC LC 39A",
      full_name: "Kennedy Space Center Launch Complex 39A",
      locality: "Cape Canaveral",
      region: "Florida",
      latitude: 28.6082268,
      longitude: -80.6042818,
      launch_attempts: 160,
      launch_successes: 158,
      wikipedia: "https://en.wikipedia.org/wiki/Kennedy_Space_Center_Launch_Complex_39",
      details: "NASA's historic launch pad leased by SpaceX for Falcon 9 and Falcon Heavy launches.",
      status: "active",
      timezone: "America/New_York",
      rockets: ["5e9d0d95edd0e13b77f446f8", "5e9d0d95edd0e13a6f446f9"]
    }
  ],

  payloads: [
    {
      id: "5eb0e4b5b6c3bb0006eeb1e1",
      name: "FalconSat-1",
      type: "Satellite",
      reused: false,
      manufacturers: ["SSTL"],
      mass_kg: 19.5,
      mass_lbs: 43,
      orbit: "LEO",
      customers: ["DARPA"],
      reference_system: "geocentric",
      regime: "low-earth",
      nationality: "United States"
    },
    {
      id: "5eb0e4b6b6c3bb0006eeb1e2",
      name: "DemoSat",
      type: "Mass Simulator",
      reused: false,
      manufacturers: ["SpaceX"],
      mass_kg: 1000,
      mass_lbs: 2205,
      orbit: "LEO",
      customers: ["SpaceX"],
      reference_system: "geocentric",
      regime: "low-earth",
      nationality: "United States"
    }
  ],

  roadster: {
    name: "Elon Musk's Tesla Roadster",
    launch_date_utc: "2018-02-06T20:45:00.000Z",
    launch_date_unix: 1517949900,
    launch_mass_kg: 1350,
    launch_mass_lbs: 2976,
    norad_id: 43205,
    epoch_jd: 2461249.5,
    orbit_type: "heliocentric",
    apoapsis_au: 1.664,
    periapsis_au: 0.986,
    semi_major_axis_au: 1.325,
    eccentricity: 0.256,
    inclination: 1.077,
    longitude_of_ascending_node: 317.094,
    argument_of_periapsis: 177.525,
    period_days: 557,
    speed_kph: 75000,
    speed_mph: 46600,
    earth_distance_km: 300000000,
    earth_distance_mi: 186000000,
    mars_distance_km: 150000000,
    mars_distance_mi: 93000000,
    wikipedia: "https://en.wikipedia.org/wiki/Elon_Musk%27s_Tesla_Roadster",
    details: "Elon Musk's cherry red Tesla Roadster launched on Falcon Heavy's maiden flight. It contains a mannequin dummy dressed in a spacesuit, nicknamed 'Starman', sitting in the driver's seat.",
    flickr_images: [
      "https://farm5.staticflickr.com/4615/28343110759_3a6a9b530c_b.jpg",
      "https://farm5.staticflickr.com/4706/40020162542_8746da90a1_b.jpg"
    ]
  },

  rockets: [
    {
      id: "5e9d0d95edd0e13709f446f7",
      name: "Falcon 1",
      type: "rocket",
      active: false,
      stages: 2,
      boosters: 0,
      cost_per_launch: 6700000,
      success_rate_pct: 40,
      first_flight: "2006-03-24",
      country: "Republic of the Marshall Islands",
      company: "SpaceX",
      description: "The Falcon 1 was a two-stage, liquid-fueled orbital launch vehicle designed and manufactured by SpaceX. It was successfully launched on September 28, 2008, making it the first privately developed liquid-fueled launch vehicle to achieve orbit.",
      wikipedia: "https://en.wikipedia.org/wiki/Falcon_1",
      flickr_images: [
        "https://imgur.com/DaCf296.jpg",
        "https://imgur.com/azY3vxl.jpg"
      ],
      height: {
        meters: 22.25,
        feet: 73
      },
      diameter: {
        meters: 1.68,
        feet: 5.5
      },
      mass: {
        kg: 30146,
        lb: 66460
      }
    },
    {
      id: "5e9d0d95edd0e13b77f446f8",
      name: "Falcon 9",
      type: "rocket",
      active: true,
      stages: 2,
      boosters: 0,
      cost_per_launch: 50000000,
      success_rate_pct: 98,
      first_flight: "2010-06-04",
      country: "United States",
      company: "SpaceX",
      description: "Falcon 9 is a reusable, two-stage rocket designed and manufactured by SpaceX for the reliable and safe transport of people and payloads into Earth orbit and beyond. Falcon 9 is the world's first orbital class reusable rocket.",
      wikipedia: "https://en.wikipedia.org/wiki/Falcon_9",
      flickr_images: [
        "https://farm1.staticflickr.com/929/28787330287_95839c1750_b.jpg",
        "https://farm4.staticflickr.com/3914/15118079089_489ab31e31_b.jpg"
      ],
      height: {
        meters: 70,
        feet: 229.6
      },
      diameter: {
        meters: 3.7,
        feet: 12
      },
      mass: {
        kg: 549054,
        lb: 1207920
      }
    }
  ],

  ships: [
    {
      id: "5ea6ed2f080df40006ac85cf",
      name: "OCISLY",
      type: "Cargo",
      active: true,
      home_port: "Port Canaveral",
      roles: ["ASDS landing pad"],
      image: "https://i.imgur.com/83p1fS3.png",
      wikipedia: "https://en.wikipedia.org/wiki/Autonomous_spaceport_drone_ship",
      launches: ["5eb87cd9ffd86e000604b32a"],
      last_known_course: 0,
      speed_kn: 0,
      status: "Operational",
      imo: 8856102,
      mmsi: 367673550,
      weight_kg: 800000,
      weight_lbs: 1763700,
      year_built: 2015
    },
    {
      id: "5ea6ed2f080df40006ac85d0",
      name: "GO Quest",
      type: "Cargo",
      active: true,
      home_port: "Port Canaveral",
      roles: ["Support Ship"],
      image: "https://i.imgur.com/49m66r1.png",
      wikipedia: "https://en.wikipedia.org/wiki/GO_Quest",
      launches: ["5eb87cd9ffd86e000604b32a", "5eb87cdaffd86e000604b32b"],
      last_known_course: 180,
      speed_kn: 10,
      status: "Operational",
      imo: 9534567,
      mmsi: 367673551,
      weight_kg: 400000,
      weight_lbs: 881849,
      year_built: 2014
    }
  ],

  starlink: [
    {
      id: "5eed7714096e59000698562d",
      version: "v1.0",
      spaceTrack: {
        OBJECT_NAME: "STARLINK-1431",
        LAUNCH_DATE: "2020-06-03",
        DEB_STATUS: "active",
        LAUNCH_SITE: "KSC LC 39A",
        EPOCH: "2020-06-04T12:00:00.000000",
        MEAN_MOTION: 15.06403248,
        ECCENTRICITY: 0.0001354,
        INCLINATION: 53.054,
        PERIOD: 95.592
      }
    },
    {
      id: "5eed7714096e59000698562e",
      version: "v1.0",
      spaceTrack: {
        OBJECT_NAME: "STARLINK-1432",
        LAUNCH_DATE: "2020-06-03",
        DEB_STATUS: "active",
        LAUNCH_SITE: "KSC LC 39A",
        EPOCH: "2020-06-04T12:00:00.000000",
        MEAN_MOTION: 15.06403248,
        ECCENTRICITY: 0.0001354,
        INCLINATION: 53.054,
        PERIOD: 95.592
      }
    }
  ]
};
