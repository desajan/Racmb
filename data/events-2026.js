(function (root) {
  const events = [
  {
    "id": "18123444623048439",
    "title": "Jeans Collection Drive",
    "category": "Service",
    "summary": "Together with SDSN Club at Kantipur City College, we collected used jeans for Chakraviu Nepal to turn into school bags and stationery pouches for students in Karnali.",
    "postedAt": "2026-12-10T13:58:46+0000",
    "permalink": "https://www.instagram.com/p/DgxUOBYCAVS/",
    "image": "images/events/2026/18123444623048439.jpg"
  },
  {
    "id": "18178287145454802",
    "title": "Nationwide Blood Donation Drive",
    "category": "Service",
    "summary": "The club shared the 13th Late Rtr. Sachin Memorial Nationwide Blood Donation Drive held on 5 December at LMC Office, Pulchowk.",
    "postedAt": "2026-12-04T16:05:13+0000",
    "permalink": "https://www.instagram.com/p/DgiF6aFRUI0/",
    "image": "images/events/2026/18178287145454802.jpg"
  },
  {
    "id": "18097736876680119",
    "title": "Chhath Photo Competition",
    "category": "Culture",
    "summary": "Our Chhath photography competition invited people to capture the festival's traditions and spirit. The club showcased 18 contestant entries on Instagram.",
    "postedAt": "2026-11-14T15:40:44+0000",
    "permalink": "https://www.instagram.com/p/DfujNcEvNLG/",
    "image": "images/events/2026/18097736876680119.jpg",
    "relatedCount": 18
  },
  {
    "id": "18109063736092250",
    "title": "Polio Plus Walkathon",
    "category": "Service",
    "summary": "With Interact Zone 6 and Rotaract Club of Nepal National Hospital, we walked through Patan to raise awareness for a polio-free world.",
    "postedAt": "2026-10-11T11:18:06+0000",
    "permalink": "https://www.instagram.com/p/DeWiIyfk36H/",
    "image": "images/events/2026/18109063736092250.jpg"
  },
  {
    "id": "18366015583212295",
    "title": "Tree Plantation in Banepa",
    "category": "Service",
    "summary": "With Rotary and Rotaract partners from the Matribhumi family and Kavre, we planted around 120 saplings at Chapleti, Banepa.",
    "postedAt": "2026-09-09T03:03:18+0000",
    "permalink": "https://www.instagram.com/p/DdDQEvyCLt5/",
    "image": "images/events/2026/18366015583212295.jpg"
  },
  {
    "id": "18087727967664475",
    "title": "First Installation Ceremony",
    "category": "Leadership",
    "summary": "We celebrated the club's first installation ceremony at Prime CA, Lagankhel on 8 August, beginning a new year of shared service and leadership.",
    "postedAt": "2026-09-03T15:53:35+0000",
    "permalink": "https://www.instagram.com/p/Dc1LdMyiGbY/",
    "image": "images/events/2026/18087727967664475.jpg"
  },
  {
    "id": "17906923344307213",
    "title": "The Founders' Table",
    "category": "Learning",
    "summary": "RACMB joined as a co-host for this International Youth Day panel, bringing young leaders together for ideas, learning and connection.",
    "postedAt": "2026-09-03T11:30:59+0000",
    "permalink": "https://www.instagram.com/p/Dc0tZ43E09f/",
    "image": "images/events/2026/17906923344307213.jpg"
  },
  {
    "id": "18624317644023771",
    "title": "YUVAPATH: Road Safety & Youth",
    "category": "Service",
    "summary": "Our club joined YUVAPATH as a co-host to promote road safety awareness and responsible choices among young people.",
    "postedAt": "2026-09-02T13:50:22+0000",
    "permalink": "https://www.instagram.com/p/DcyYj4FE8mW/",
    "image": "images/events/2026/18624317644023771.jpg"
  },
  {
    "id": "18154367128512624",
    "title": "District Grant Management Seminar",
    "category": "Learning",
    "summary": "Members joined the Rotary Year 2026–27 seminar to learn about planning, grant management and responsible delivery of service projects.",
    "postedAt": "2026-09-02T13:08:33+0000",
    "permalink": "https://www.instagram.com/p/DcyTxhck1xN/",
    "image": "images/events/2026/18154367128512624.jpg"
  },
  {
    "id": "18130961170729829",
    "title": "Budhanilkantha Charter Day Visit",
    "category": "Fellowship",
    "summary": "We joined Rotaract Club of Budhanilkantha's 21st Charter Day at Happy Children's Home for games, music and moments with the children.",
    "postedAt": "2026-08-16T08:56:20+0000",
    "permalink": "https://www.instagram.com/p/DcGFZYjE0B0/",
    "image": "images/events/2026/18130961170729829.jpg"
  },
  {
    "id": "17928514050144986",
    "title": "First General Meeting of RY 2026–27",
    "category": "Fellowship",
    "summary": "Members met at Mitho Station on 11 July to discuss priorities for the new tenure and strengthen fellowship for the year ahead.",
    "postedAt": "2026-08-16T05:43:21+0000",
    "permalink": "https://www.instagram.com/p/DcFvT6Bk-lC/",
    "image": "images/events/2026/17928514050144986.jpg"
  },
  {
    "id": "18129193708634873",
    "title": "Parent Rotary Club Installation",
    "category": "Fellowship",
    "summary": "We attended the 11th installation ceremony of the Rotary Club of Matribhumi Baluwatar and welcomed President Rtn. Rabin Dhakal.",
    "postedAt": "2026-07-29T01:55:56+0000",
    "permalink": "https://www.instagram.com/p/DbW--kQiPyq/",
    "image": "images/events/2026/18129193708634873.jpg"
  },
  {
    "id": "18107256989058147",
    "title": "PST Elect Learning Seminar",
    "category": "Learning",
    "summary": "Secretary Elect Rtr. Prishma Dahal and Treasurer Elect Rtr. Ayusha Pant represented the club at the seminar in Bhaktapur.",
    "postedAt": "2026-07-08T14:30:02+0000",
    "permalink": "https://www.instagram.com/p/DaiQoUGiF8A/",
    "image": "images/events/2026/18107256989058147.jpg"
  },
  {
    "id": "18600392455022069",
    "title": "Medical First Responder Training",
    "category": "Learning",
    "summary": "Our Membership Development Chair volunteered in a five-day training program on first response to road traffic crashes.",
    "postedAt": "2026-07-08T08:15:23+0000",
    "permalink": "https://www.instagram.com/p/DahlwuYiJX0/",
    "image": "images/events/2026/18600392455022069.jpg"
  },
  {
    "id": "18108862982075897",
    "title": "District Assembly and Recognition",
    "category": "Leadership",
    "summary": "Members joined the 19th District Assembly and learning events, where the club received Distinguished Excellence and a Project Bajura service award.",
    "postedAt": "2026-07-08T04:15:14+0000",
    "permalink": "https://www.instagram.com/p/DahKQx6CPvZ/",
    "image": "images/events/2026/18108862982075897.jpg"
  },
  {
    "id": "17929310016123259",
    "title": "Rotary Youth Leadership Award 2026",
    "category": "Leadership",
    "summary": "Our Charter President and Young Leader's Contact served on the organizing committee for RYLA 2026 in Bhaktapur.",
    "postedAt": "2026-07-08T02:15:33+0000",
    "permalink": "https://www.instagram.com/p/Dag8fZGCN9b/",
    "image": "images/events/2026/17929310016123259.jpg"
  },
  {
    "id": "18193897462326633",
    "title": "Zone IX Recognition Ceremony",
    "category": "Leadership",
    "summary": "The club received the Emergent Award at Zone IX's first recognition ceremony, celebrating growth, service and fellowship.",
    "postedAt": "2026-07-07T14:39:14+0000",
    "permalink": "https://www.instagram.com/p/Dafs154CGJ7/",
    "image": "images/events/2026/18193897462326633.jpg"
  },
  {
    "id": "18199830553368609",
    "title": "Charter Tenure Closing Meeting",
    "category": "Fellowship",
    "summary": "We closed RY 2025–26 with a club meeting and fellowship session at Gaun Bhitri Cafe, reflecting on the charter year's achievements.",
    "postedAt": "2026-07-07T14:30:07+0000",
    "permalink": "https://www.instagram.com/p/DafrzG-iNKI/",
    "image": "images/events/2026/18199830553368609.jpg"
  }
];
  if (typeof module !== 'undefined' && module.exports) module.exports = events;
  if (root) root.RACMB_EVENTS_2026 = events;
})(typeof window === 'undefined' ? null : window);
