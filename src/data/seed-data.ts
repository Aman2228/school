import type { Application, Deadline, Program, School, SyncMeta, Task } from '@/lib/database.types';

export interface SeedBundle {
  schools: School[];
  programs: Program[];
  deadlines: Deadline[];
  applications: Application[];
  tasks: Task[];
  syncMeta: SyncMeta;
}

const SEED_SCHOOLS: School[] = [
  {
    "id": "9df66cfb-3d20-57ed-a4cf-b80f28cd8cd2",
    "name": "Harvard Business School (HBS)",
    "country": "United States",
    "city": "Boston, MA",
    "website": "https://www.hbs.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 100,
    "ranking_summary": "M7 #1 Global Brand · QS/FT Top 5 MBA",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "5c95b3c8-20b6-5478-b35d-e7eed447dd82",
    "name": "Stanford Graduate School of Business (GSB)",
    "country": "United States",
    "city": "Stanford, CA",
    "website": "https://www.gsb.stanford.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 100,
    "ranking_summary": "M7 · #1 Most Selective Global MBA",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "7a3d11b0-0a90-5832-b056-68d1afda4520",
    "name": "Wharton School, University of Pennsylvania",
    "country": "United States",
    "city": "Philadelphia",
    "website": "https://mba.wharton.upenn.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 99,
    "ranking_summary": "M7 · FT #1 Global MBA · Finance #1",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "fbd11e38-51a4-5400-820f-7fdcb66e032d",
    "name": "HEC Paris",
    "country": "France",
    "city": "Jouy-en-Josas (Paris)",
    "website": "https://www.hec.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 98,
    "ranking_summary": "FT MiM #2 & MS Finance #1 Worldwide · Triple Crown",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "3f4299fd-9905-5daf-b7b7-4cc761ec698e",
    "name": "MIT Sloan School of Management",
    "country": "United States",
    "city": "Cambridge, MA",
    "website": "https://mitsloan.mit.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 98,
    "ranking_summary": "M7 · #1 Tech/Quant MBA & MFin Global",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "c798734a-a57f-5584-a4fd-4606796fca41",
    "name": "University of St. Gallen (HSG)",
    "country": "Switzerland",
    "city": "St. Gallen",
    "website": "https://www.unisg.ch",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 98,
    "ranking_summary": "FT MiM #1 Worldwide (2026, 15x #1) · Triple Crown",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "f236e657-84fb-54b3-928c-67c2ba8bdb61",
    "name": "INSEAD",
    "country": "France",
    "city": "Fontainebleau / Singapore",
    "website": "https://www.insead.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 97,
    "ranking_summary": "FT Global Top 5 MBA & Top 5 MiM · Triple Crown",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "53750a3d-8b21-5ce6-b5be-6b45d218d562",
    "name": "London Business School (LBS)",
    "country": "United Kingdom",
    "city": "London",
    "website": "https://www.london.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 97,
    "ranking_summary": "FT Top 5 MiM & MFA Worldwide · Triple Crown",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "735c8901-c29b-59e7-abdb-51e750dd780e",
    "name": "Chicago Booth School of Business",
    "country": "United States",
    "city": "Chicago, IL",
    "website": "https://www.chicagobooth.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 96,
    "ranking_summary": "M7 · Global Top 5 MBA & Quant MiM",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "b1de3a1c-6c77-5d71-a3c0-f44b2d2c20ae",
    "name": "Columbia Business School",
    "country": "United States",
    "city": "New York, NY",
    "website": "https://business.columbia.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 96,
    "ranking_summary": "M7 · Ivy League NYC Finance & Consulting Hub",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "8b246448-50db-59f2-be7e-cde2c2785a7f",
    "name": "IIM Ahmedabad",
    "country": "India",
    "city": "Ahmedabad",
    "website": "https://www.iima.ac.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "S-Tier",
    "credibility_score": 96,
    "ranking_summary": "NIRF #1 India · FT Top 35 Global · EQUIS",
    "accreditations": [
      "EQUIS",
      "NIRF #1"
    ],
    "is_new_discovery": false
  },
  {
    "id": "7a6d262d-19a8-562f-9b26-bc1c236cae5b",
    "name": "Northwestern Kellogg School of Management",
    "country": "United States",
    "city": "Evanston, IL",
    "website": "https://www.kellogg.northwestern.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 96,
    "ranking_summary": "M7 · Global Top 5 Marketing & Consulting MBA",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "e3ea1170-ecaa-513b-8700-f489be794bbf",
    "name": "IIM Bangalore",
    "country": "India",
    "city": "Bengaluru",
    "website": "https://www.iimb.ac.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "S-Tier",
    "credibility_score": 95,
    "ranking_summary": "NIRF #2 India · FT Top 45 Global · EQUIS",
    "accreditations": [
      "EQUIS",
      "NIRF #2"
    ],
    "is_new_discovery": false
  },
  {
    "id": "30ffb473-9f35-5b50-b2c2-4049cce7d018",
    "name": "University of Oxford — Saïd Business School",
    "country": "United Kingdom",
    "city": "Oxford",
    "website": "https://www.sbs.ox.ac.uk",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 95,
    "ranking_summary": "QS Global Top 3 MFE · Oxbridge Prestige",
    "accreditations": [
      "EQUIS"
    ],
    "is_new_discovery": false
  },
  {
    "id": "52f8b610-88f0-53df-9d54-d388417c6872",
    "name": "ESCP Business School",
    "country": "France",
    "city": "Paris / Multi-campus",
    "website": "https://escp.eu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 94,
    "ranking_summary": "FT MiM Top 6 Worldwide · 6 European Campuses",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "bc228e8d-1de4-58b8-8f70-7ab9b5d57e7e",
    "name": "ESSEC Business School",
    "country": "France",
    "city": "Cergy (Paris) / Singapore",
    "website": "https://www.essec.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 94,
    "ranking_summary": "FT MiM Top 10 & MS Finance Top 5 · Triple Crown",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "a5394d83-0312-5ebe-809c-824fc8c9883b",
    "name": "IIM Calcutta",
    "country": "India",
    "city": "Kolkata",
    "website": "https://www.iimcal.ac.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "S-Tier",
    "credibility_score": 94,
    "ranking_summary": "NIRF Top 5 · India #1 Finance · Triple Crown",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "8185ef1b-d8af-5926-9a26-cb21cb3180ad",
    "name": "Indian School of Business (ISB)",
    "country": "India",
    "city": "Hyderabad",
    "website": "https://www.isb.edu",
    "logo_url": null,
    "region": "India",
    "global_tier": "S-Tier",
    "credibility_score": 94,
    "ranking_summary": "FT Top 35 Global · Triple Crown · PGP YL",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "f99d0d3a-3115-5e44-b386-a3c045ac5dbb",
    "name": "London School of Economics (LSE)",
    "country": "United Kingdom",
    "city": "London",
    "website": "https://www.lse.ac.uk",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 94,
    "ranking_summary": "QS Top 5 Finance & Management · Premier IB Feeder",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "d5bd7b6a-3a18-56c7-94b8-a02fbcdad0e6",
    "name": "University of Cambridge — Judge Business School",
    "country": "United Kingdom",
    "city": "Cambridge",
    "website": "https://www.jbs.cam.ac.uk",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 94,
    "ranking_summary": "Oxbridge Prestige · Top UK MPhil Management",
    "accreditations": [
      "EQUIS"
    ],
    "is_new_discovery": false
  },
  {
    "id": "cccfc09d-56dc-5cdd-b44e-7584d3623988",
    "name": "UC Berkeley Haas School of Business",
    "country": "United States",
    "city": "Berkeley, CA",
    "website": "https://haas.berkeley.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 93,
    "ranking_summary": "US Top 10 MBA · #1 Public Tech/VC MBA",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "144892e6-ba0a-5ea3-b67d-9953176a631c",
    "name": "Yale School of Management (SOM)",
    "country": "United States",
    "city": "New Haven, CT",
    "website": "https://som.yale.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "S-Tier",
    "credibility_score": 93,
    "ranking_summary": "Ivy League Top 10 US MBA · Silver Scholars",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "9cdab73c-52a9-5f57-b415-907c8ec5bd88",
    "name": "FMS Delhi (Faculty of Management Studies)",
    "country": "India",
    "city": "New Delhi",
    "website": "https://www.fms.edu",
    "logo_url": null,
    "region": "India",
    "global_tier": "S-Tier",
    "credibility_score": 92,
    "ranking_summary": "India #1 ROI (~₹2.6L Fee) · Legacy Tier-1",
    "accreditations": [
      "DU Legacy"
    ],
    "is_new_discovery": false
  },
  {
    "id": "e0a8f4f5-3540-5571-87a4-9f518aa6bcdc",
    "name": "XLRI Jamshedpur",
    "country": "India",
    "city": "Jamshedpur",
    "website": "https://xlri.ac.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "S-Tier",
    "credibility_score": 92,
    "ranking_summary": "India #1 HR & Top 6 Overall · AACSB & AMBA",
    "accreditations": [
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "b33030a9-93a6-52e2-9604-9936f81bd507",
    "name": "Bocconi University",
    "country": "Italy",
    "city": "Milan",
    "website": "https://www.unibocconi.it",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 91,
    "ranking_summary": "FT Top 10 MiM & MS Finance · Italy #1 · Triple Crown",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "1da317d1-3693-5386-beac-f7d494d9c57e",
    "name": "IESE Business School",
    "country": "Spain",
    "city": "Madrid / Barcelona",
    "website": "https://www.iese.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 91,
    "ranking_summary": "FT Top 5 Global MBA & Rising MiM · Triple Crown",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "83e3098d-c4bc-5258-8f92-79f4439f5e25",
    "name": "IIM Lucknow",
    "country": "India",
    "city": "Lucknow",
    "website": "https://www.iiml.ac.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 1",
    "credibility_score": 91,
    "ranking_summary": "BLACKI Elite · NIRF Top 7 · AACSB & AMBA",
    "accreditations": [
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "cc5e317a-166a-5a4c-a99b-86c55746239e",
    "name": "Imperial College Business School",
    "country": "United Kingdom",
    "city": "London",
    "website": "https://www.imperial.ac.uk/business-school",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 91,
    "ranking_summary": "QS Top 10 UK/Global STEM Business · Triple Crown",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "6ba567fc-5541-5533-a35c-2e328964fb4f",
    "name": "NUS Business School",
    "country": "Singapore",
    "city": "Singapore",
    "website": "https://bschool.nus.edu.sg",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 91,
    "ranking_summary": "QS #1 Asia Business School · AACSB & EQUIS",
    "accreditations": [
      "AACSB",
      "EQUIS"
    ],
    "is_new_discovery": false
  },
  {
    "id": "1f1ca336-1453-5661-9bc5-59f7e5972e43",
    "name": "SPJIMR Mumbai",
    "country": "India",
    "city": "Mumbai",
    "website": "https://www.spjimr.org",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 1",
    "credibility_score": 91,
    "ranking_summary": "FT Top 40 MiM Global · NIRF Top 20 · Triple Crown",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "c1b38ed1-1e89-56de-a6df-dd078301478c",
    "name": "IIM Kozhikode",
    "country": "India",
    "city": "Kozhikode",
    "website": "https://iimk.ac.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 1",
    "credibility_score": 90,
    "ranking_summary": "BLACKI Elite · NIRF #3 India · EQUIS & AMBA",
    "accreditations": [
      "EQUIS",
      "AMBA",
      "NIRF #3"
    ],
    "is_new_discovery": false
  },
  {
    "id": "a35637e6-bb50-587a-b741-456123e294d6",
    "name": "IIM Mumbai (formerly NITIE)",
    "country": "India",
    "city": "Mumbai",
    "website": "https://iimmumbai.ac.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 1",
    "credibility_score": 90,
    "ranking_summary": "NIRF #6 India · #1 Operations & Supply Chain",
    "accreditations": [
      "NIRF Top 10"
    ],
    "is_new_discovery": false
  },
  {
    "id": "a25ae845-e7d3-55e2-9a05-d1ce2e55e30b",
    "name": "Michigan Ross School of Business",
    "country": "United States",
    "city": "Ann Arbor, MI",
    "website": "https://michiganross.umich.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 90,
    "ranking_summary": "US Top 15 MBA · Consulting & Tech Feeder",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "dceeccf4-4e37-52dc-a405-c4151a024cea",
    "name": "UVA Darden School of Business",
    "country": "United States",
    "city": "Charlottesville, VA",
    "website": "https://www.darden.virginia.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 90,
    "ranking_summary": "US Top 15 MBA · #1 Case-Method Teaching",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "af33d3e9-196c-57b8-ac9b-9102e2f900ca",
    "name": "IE Business School",
    "country": "Spain",
    "city": "Madrid",
    "website": "https://www.ie.edu/business-school/",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 89,
    "ranking_summary": "FT Top 15 MiM · Entrepreneurship Leader · Triple Crown",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "4a788152-83c9-54ef-b8f9-7d2b923599b9",
    "name": "IIT Delhi — DMS (Dept. of Management Studies)",
    "country": "India",
    "city": "New Delhi",
    "website": "https://dms.iitd.ac.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 1",
    "credibility_score": 89,
    "ranking_summary": "NIRF #4 India · High ROI IIT Brand",
    "accreditations": [
      "NIRF Top 5"
    ],
    "is_new_discovery": false
  },
  {
    "id": "e187d75c-90fd-560f-857b-44ddd779a550",
    "name": "Rotterdam School of Management (RSM)",
    "country": "Netherlands",
    "city": "Rotterdam",
    "website": "https://www.rsm.nl",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 89,
    "ranking_summary": "FT Top 15 MiM · Netherlands #1 · Triple Crown",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "16e71a15-e314-5cbc-99e4-7d12ed1edc66",
    "name": "Stockholm School of Economics (SSE)",
    "country": "Sweden",
    "city": "Stockholm",
    "website": "https://www.hhs.se",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 89,
    "ranking_summary": "FT Top 20 MiM · Nordic #1 Business School",
    "accreditations": [
      "EQUIS"
    ],
    "is_new_discovery": false
  },
  {
    "id": "b8c5c4b9-1ab7-504c-a2e3-2f809ca75862",
    "name": "WHU – Otto Beisheim School of Management",
    "country": "Germany",
    "city": "Vallendar",
    "website": "https://www.whu.edu",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 89,
    "ranking_summary": "FT Top 20 MiM · Germany #1 Private B-School",
    "accreditations": [
      "EQUIS",
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "5dd7fade-8170-5b4d-95aa-594690bf143d",
    "name": "IIFT Delhi (Indian Institute of Foreign Trade)",
    "country": "India",
    "city": "New Delhi / Kolkata",
    "website": "https://www.iift.ac.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 1",
    "credibility_score": 88,
    "ranking_summary": "AACSB Accredited · Premier Trade & Finance",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "d4e543c4-ad2d-5a43-b7b7-38c91dd300ae",
    "name": "IIM Indore",
    "country": "India",
    "city": "Indore",
    "website": "https://iimidr.ac.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 1",
    "credibility_score": 88,
    "ranking_summary": "BLACKI Elite · NIRF Top 8 · Triple Crown",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "8fde331e-b33f-555c-988b-0faa440369ba",
    "name": "IIT Bombay — SJMSOM",
    "country": "India",
    "city": "Mumbai",
    "website": "https://www.som.iitb.ac.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 1",
    "credibility_score": 88,
    "ranking_summary": "NIRF Top 10 · High ROI & Small Batch Size",
    "accreditations": [
      "NIRF Top 10"
    ],
    "is_new_discovery": false
  },
  {
    "id": "f9643811-2c02-53b8-b79d-9678c097ee99",
    "name": "JBIMS Mumbai",
    "country": "India",
    "city": "Mumbai",
    "website": "https://jbims.edu",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 1",
    "credibility_score": 88,
    "ranking_summary": "Legacy Mumbai Finance Hub · Ultra-High ROI",
    "accreditations": [
      "Mumbai Legacy"
    ],
    "is_new_discovery": false
  },
  {
    "id": "3e2ab442-a354-522c-a940-e18cdc4decdf",
    "name": "NTU Nanyang Business School",
    "country": "Singapore",
    "city": "Singapore",
    "website": "https://www.ntu.edu.sg/business",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 88,
    "ranking_summary": "Asia Top 5 Business School · AACSB & EQUIS",
    "accreditations": [
      "AACSB",
      "EQUIS"
    ],
    "is_new_discovery": false
  },
  {
    "id": "2adde8a8-71f6-5d03-924c-de8312342b9e",
    "name": "University of Mannheim (Mannheim Business School)",
    "country": "Germany",
    "city": "Mannheim",
    "website": "https://www.bwl.uni-mannheim.de",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 88,
    "ranking_summary": "Germany #1 Public B-School · Triple Crown · High ROI",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "7b78a506-b1fb-5d5a-b0b4-7f44114d9234",
    "name": "Copenhagen Business School (CBS)",
    "country": "Denmark",
    "city": "Copenhagen",
    "website": "https://www.cbs.dk",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 87,
    "ranking_summary": "Nordic Top 3 · CEMS Partner · Triple Crown",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "7273ff38-7a3c-563d-86d7-c2cbf6c8bcac",
    "name": "MDI Gurgaon",
    "country": "India",
    "city": "Gurugram",
    "website": "https://mdi.ac.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 1",
    "credibility_score": 87,
    "ranking_summary": "NCR #1 Private B-School · Triple Crown",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "be7cc939-79f8-5df8-aac1-1f00c2526773",
    "name": "Singapore Management University (SMU)",
    "country": "Singapore",
    "city": "Singapore",
    "website": "https://masters.smu.edu.sg",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 87,
    "ranking_summary": "FT MiM Top 30 · Triple Crown · Singapore CBD",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "e6a56956-c3d3-5bb4-b9b3-61336d49f065",
    "name": "TISS Mumbai",
    "country": "India",
    "city": "Mumbai",
    "website": "https://tiss.edu",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 1",
    "credibility_score": 87,
    "ranking_summary": "India Top 2 HR Program · Ultra-High ROI",
    "accreditations": [
      "NAAC A+"
    ],
    "is_new_discovery": false
  },
  {
    "id": "da51603b-9468-5690-b8b3-760eadc1c6b5",
    "name": "IIM Shillong",
    "country": "India",
    "city": "Shillong",
    "website": "https://www.iimshillong.ac.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 1",
    "credibility_score": 86,
    "ranking_summary": "Oldest Non-BLACKI IIM · Strong Consulting Growth",
    "accreditations": [
      "IIM Legacy"
    ],
    "is_new_discovery": false
  },
  {
    "id": "24f42213-612d-5549-baf8-73f4f63641f7",
    "name": "Nova SBE",
    "country": "Portugal",
    "city": "Carcavelos (Lisbon)",
    "website": "https://www.novasbe.unl.pt",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 86,
    "ranking_summary": "FT Top 20 MiM & Finance · Triple Crown · High ROI",
    "accreditations": [
      "EQUIS",
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "e65fcb73-b5a2-5240-81ef-1c1f6a2e76c8",
    "name": "University of Melbourne",
    "country": "Australia",
    "city": "Melbourne",
    "website": "https://study.unimelb.edu.au",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 1",
    "credibility_score": 86,
    "ranking_summary": "QS #1 Australia University · AACSB & EQUIS",
    "accreditations": [
      "AACSB",
      "EQUIS"
    ],
    "is_new_discovery": false
  },
  {
    "id": "4248a2d6-b38a-524c-9dc1-6c0081b2051f",
    "name": "SIBM Pune",
    "country": "India",
    "city": "Pune",
    "website": "https://www.sibmpune.edu.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 2",
    "credibility_score": 84,
    "ranking_summary": "NIRF Top 15 · Flagship Symbiosis MBA",
    "accreditations": [
      "NIRF Top 15"
    ],
    "is_new_discovery": false
  },
  {
    "id": "8d607a02-7c67-57ed-875a-d46c626aa030",
    "name": "MICA Ahmedabad",
    "country": "India",
    "city": "Ahmedabad",
    "website": "https://www.mica.ac.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 2",
    "credibility_score": 83,
    "ranking_summary": "India #1 Niche Brand & Communications B-School",
    "accreditations": [
      "AICTE"
    ],
    "is_new_discovery": false
  },
  {
    "id": "dedebaef-6107-553c-809d-fb9ddcbf253f",
    "name": "NMIMS Mumbai",
    "country": "India",
    "city": "Mumbai",
    "website": "https://sbm.nmims.edu",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 2",
    "credibility_score": 83,
    "ranking_summary": "AACSB Accredited · Mumbai Corporate Hub",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "02f23f00-8e29-5dd0-ab38-7cb667dbff7e",
    "name": "BITSoM (BITS School of Management)",
    "country": "India",
    "city": "Mumbai",
    "website": "https://www.bitsom.edu.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 2",
    "credibility_score": 82,
    "ranking_summary": "BITS Pilani Backed · Global Visiting Faculty",
    "accreditations": [
      "BITS Legacy"
    ],
    "is_new_discovery": false
  },
  {
    "id": "5c63eb3b-1593-5d12-8299-cb2c10803ac1",
    "name": "SCMHRD Pune",
    "country": "India",
    "city": "Pune",
    "website": "https://www.scmhrd.edu",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 2",
    "credibility_score": 82,
    "ranking_summary": "AACSB Accredited · Top SNAP B-School",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "09f87113-4e00-556f-a190-f0a7ab330204",
    "name": "XIMB (XIM University)",
    "country": "India",
    "city": "Bhubaneswar",
    "website": "https://xim.edu.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 2",
    "credibility_score": 81,
    "ranking_summary": "Legacy Eastern India Private B-School",
    "accreditations": [
      "SAQS"
    ],
    "is_new_discovery": false
  },
  {
    "id": "778b2ae4-c781-50bd-b610-95633f866a0b",
    "name": "IMT Ghaziabad",
    "country": "India",
    "city": "Ghaziabad",
    "website": "https://www.imt.edu",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 2",
    "credibility_score": 80,
    "ranking_summary": "AACSB Accredited · Marketing Legacy",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "6d297338-706e-577a-b10d-92a7411082b9",
    "name": "IMI New Delhi",
    "country": "India",
    "city": "New Delhi",
    "website": "https://www.imi.edu",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 2",
    "credibility_score": 79,
    "ranking_summary": "AMBA Accredited · Delhi Finance & Consulting",
    "accreditations": [
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "e06c1889-756c-54bc-b91e-c7c2fbdc5824",
    "name": "TAPMI Manipal",
    "country": "India",
    "city": "Manipal",
    "website": "https://www.tapmi.edu.in",
    "logo_url": null,
    "region": "India",
    "global_tier": "Tier 2",
    "credibility_score": 78,
    "ranking_summary": "AACSB & AMBA Accredited · Finance & Marketing",
    "accreditations": [
      "AACSB",
      "AMBA"
    ],
    "is_new_discovery": false
  },
  {
    "id": "3988c4be-a3fe-5fb1-bff0-01a25217d4d0",
    "name": "University of Wollongong (Australia)",
    "country": "Australia",
    "city": "Wollongong / Sydney",
    "website": "https://www.uow.edu.au",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 2",
    "credibility_score": 75,
    "ranking_summary": "AACSB Accredited · Regional Australia Post-Study Work",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  },
  {
    "id": "f6638b67-de9f-5ac6-b7e2-35807d949a0f",
    "name": "University of Wollongong in Dubai (UOWD)",
    "country": "United Arab Emirates",
    "city": "Dubai",
    "website": "https://www.uowdubai.ac.ae",
    "logo_url": null,
    "region": "Abroad",
    "global_tier": "Tier 3",
    "credibility_score": 72,
    "ranking_summary": "AACSB Accredited · UAE/MENA Hub",
    "accreditations": [
      "AACSB"
    ],
    "is_new_discovery": false
  }
];

const SEED_PROGRAMS: Program[] = [
  {
    "id": "960f00b7-c08e-5224-945a-47cdbce4d393",
    "school_id": "fbd11e38-51a4-5400-820f-7fdcb66e032d",
    "name": "Master in Management (Grande École)",
    "degree_type": "MiM",
    "duration_months": 24,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "TAGE MAGE"
    ],
    "test_waiver_possible": false,
    "tuition": 58970,
    "currency": "EUR",
    "application_fee": 180,
    "official_url": "https://www.hec.edu/en/master-s-programs/master-management",
    "notes": "2-year total €58,970 (+ €2,500 non-EU fee; + €2,985 optional gap year). Requires 1-page CV, essays, 2 confidential references (at least 1 academic), English test (TOEFL/IELTS/TOEIC/Cambridge; waived if full degree in English), and 30-min Zoom interview."
  },
  {
    "id": "6f3d3a69-1b8a-5983-859a-cfb5bd9cc54c",
    "school_id": "fbd11e38-51a4-5400-820f-7fdcb66e032d",
    "name": "MSc International Finance",
    "degree_type": "MS Finance",
    "duration_months": 10,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "TAGE MAGE"
    ],
    "test_waiver_possible": false,
    "tuition": 48485,
    "currency": "EUR",
    "application_fee": 180,
    "official_url": "https://www.hec.edu/en/masters-programs/msc-international-finance/admissions",
    "notes": "€48,485 total (+ €2,500 non-EU fee). 1-page CV, essays, 2 references (1 academic), English test (waived if full English undergrad), 30-min Zoom interview with technical finance questions."
  },
  {
    "id": "c0d3ed12-8f61-5492-b80f-199404609675",
    "school_id": "fbd11e38-51a4-5400-820f-7fdcb66e032d",
    "name": "MSc Data Science & AI for Business (X-HEC)",
    "degree_type": "MS Analytics",
    "duration_months": 24,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "TAGE MAGE"
    ],
    "test_waiver_possible": false,
    "tuition": 58935,
    "currency": "EUR",
    "application_fee": 150,
    "official_url": "https://www.hec.edu/en/master-s-programs/master-science-data-science-ai-business-x-hec/admissions",
    "notes": "Joint 2-year degree with École Polytechnique. Year 1 at Polytechnique (€28,950) + Year 2 at HEC (€29,985). Strong math background required; 2 references, essays, English test, 30-min technical Zoom interview."
  },
  {
    "id": "7661885a-6d9f-519d-a023-fba1f2c2ff94",
    "school_id": "fbd11e38-51a4-5400-820f-7fdcb66e032d",
    "name": "MSc Marketing",
    "degree_type": "MS Marketing",
    "duration_months": 10,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "TAGE MAGE"
    ],
    "test_waiver_possible": false,
    "tuition": 36985,
    "currency": "EUR",
    "application_fee": 180,
    "official_url": "https://www.hec.edu/en/master-s-programs/master-marketing/admissions",
    "notes": "€36,985 total (+ €2,500 non-EU fee). Tracks: Consumer Goods & Luxury or Product Management & Tech. 2 references (1 academic), essays, English test, 30-min Zoom interview."
  },
  {
    "id": "b5b1ad50-7b15-5915-b5f0-b5816719b198",
    "school_id": "bc228e8d-1de4-58b8-8f70-7ab9b5d57e7e",
    "name": "Master in Management (Grande École)",
    "degree_type": "MiM",
    "duration_months": 24,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "TAGE MAGE",
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": null,
    "currency": "EUR",
    "application_fee": null,
    "official_url": "https://www.essec.edu/en/program/mim/",
    "notes": "Accepts CAT for Indian applicants alongside GMAT/GRE/TAGE MAGE. IELTS 6.5 / TOEFL iBT 95 (waived if 3+ yrs higher ed in English). Verify all 2027 round dates directly on ESSEC portal."
  },
  {
    "id": "d0394308-dd03-5eda-8a36-6dcfbfde5b52",
    "school_id": "bc228e8d-1de4-58b8-8f70-7ab9b5d57e7e",
    "name": "Master in Finance (MIF)",
    "degree_type": "MS Finance",
    "duration_months": 12,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "TAGE MAGE",
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 35180,
    "currency": "EUR",
    "application_fee": null,
    "official_url": "https://www.essec.edu/en/program/master-in-finance/",
    "notes": "1-year M2 track €35,180; 2-year M1+M2 track €51,345. CAT accepted for Indian applicants (1-yr validity). TOEFL 95 / IELTS 6.5 / Cambridge 175."
  },
  {
    "id": "cc21b493-8d98-594f-bc68-59e2191a1e16",
    "school_id": "bc228e8d-1de4-58b8-8f70-7ab9b5d57e7e",
    "name": "Master in Data Sciences & Business AI (DSBAI)",
    "degree_type": "MS Analytics",
    "duration_months": 12,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "TAGE MAGE"
    ],
    "test_waiver_possible": false,
    "tuition": 34180,
    "currency": "EUR",
    "application_fee": null,
    "official_url": "https://www.essec.edu/en/program/master-data-sciences-business-analytics/",
    "notes": "Joint degree with CentraleSupélec (rebranded from DSBA to DSBAI). 1-year M2 track €34,180; 2-year M1+M2 track €50,345. Management test mandatory; IELTS 6.5 / TOEFL 95."
  },
  {
    "id": "2cbe69af-9b6d-5355-af1d-681faf745974",
    "school_id": "bc228e8d-1de4-58b8-8f70-7ab9b5d57e7e",
    "name": "MSc in Marketing Management & Digital (MMD)",
    "degree_type": "MS Marketing",
    "duration_months": 12,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "TAGE MAGE"
    ],
    "test_waiver_possible": true,
    "tuition": 51200,
    "currency": "SGD",
    "application_fee": null,
    "official_url": "https://www.essec.edu/en/program/msc-marketing-management-digital/",
    "notes": "Delivered at ESSEC Asia-Pacific (Singapore). Total cost SGD 51,200 (tuition + registration + service fee). Deadlines at 12:00 noon Singapore time."
  },
  {
    "id": "1fc9f6eb-2419-5be2-8a2a-10ac5741df8d",
    "school_id": "52f8b610-88f0-53df-9d54-d388417c6872",
    "name": "Master in Management (MiM)",
    "degree_type": "MiM",
    "duration_months": 24,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "CAT",
      "TAGE MAGE",
      "ESCP Test"
    ],
    "test_waiver_possible": false,
    "tuition": 45000,
    "currency": "EUR",
    "application_fee": 180,
    "official_url": "https://escp.eu/programmes/master-in-management",
    "notes": "Multi-campus (Paris, London, Berlin, Madrid, Turin). Pre-Master year €22,500/yr (~€45k 2-yr estimate). Non-French grads can take ESCP Test. IELTS 6.5 / TOEFL iBT. Round 4 is for non-French degrees only."
  },
  {
    "id": "4541fbce-0853-5062-ba40-1ca1fbfc66ac",
    "school_id": "52f8b610-88f0-53df-9d54-d388417c6872",
    "name": "MSc Finance",
    "degree_type": "MS Finance",
    "duration_months": 15,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "TAGE MAGE"
    ],
    "test_waiver_possible": true,
    "tuition": 32800,
    "currency": "EUR",
    "application_fee": 130,
    "official_url": "https://escp.eu/programmes/specialised-masters-MSc/MSc-finance",
    "notes": "Paris + London campuses. Total €32,800. 2 LORs strongly recommended; personal interview 2–4 weeks post-deadline."
  },
  {
    "id": "f16fc402-3eb2-5dc8-90b8-593dd3f50a99",
    "school_id": "52f8b610-88f0-53df-9d54-d388417c6872",
    "name": "MSc Business Analytics & AI",
    "degree_type": "MS Analytics",
    "duration_months": 15,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": true,
    "tuition": 28200,
    "currency": "EUR",
    "application_fee": 130,
    "official_url": "https://escp.eu/programmes/specialised-masters-MSc/MSc-in-Business-Analytics-in-AI",
    "notes": "Formerly Big Data & Business Analytics. €28,200 total; 2 reference letters recommended; English waived if 3+ yrs Bachelor's in English."
  },
  {
    "id": "4ac5893a-e281-5b1b-a87f-8db1cf67fd20",
    "school_id": "52f8b610-88f0-53df-9d54-d388417c6872",
    "name": "MSc in Marketing & Creativity",
    "degree_type": "MS Marketing",
    "duration_months": 18,
    "intake": "Jan 2028",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": true,
    "tuition": null,
    "currency": "GBP",
    "application_fee": 130,
    "official_url": "https://escp.eu/programmes/specialised-masters-MSc/MSc-in-marketing-and-creativity",
    "notes": "London & Paris campuses (18 months). Starts Jan (with Jul–Sep Term 1 prerequisite if <240 ECTS). App fee €130."
  },
  {
    "id": "c6d062fa-2886-509f-945c-3ed2946aaee2",
    "school_id": "f236e657-84fb-54b3-928c-67c2ba8bdb61",
    "name": "Master in Management (MiM)",
    "degree_type": "MiM",
    "duration_months": 14,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 2,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": 57870,
    "currency": "EUR",
    "application_fee": 180,
    "official_url": "https://www.insead.edu/master-programmes/master-management",
    "notes": "14-month dual-campus (Fontainebleau + Singapore) for 0–2 yrs work experience. GMAT or GRE mandatory (no waiver), 4 short essays, Kira Talent video assessment, and alumni interview. Automatic Diversity & Achievement scholarship consideration (€5k–€20k)."
  },
  {
    "id": "acb890cc-4487-521b-b535-335d0fbf0f44",
    "school_id": "53750a3d-8b21-5ce6-b5be-6b45d218d562",
    "name": "Masters in Management (MiM)",
    "degree_type": "MiM",
    "duration_months": 12,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 2,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": 54950,
    "currency": "GBP",
    "application_fee": 125,
    "official_url": "https://www.london.edu/masters-degrees/masters-in-management",
    "notes": "12–16 months for recent graduates (<=2 yrs work-ex). Tuition £54,950 + £200 SA fee. GMAT/GMAT Focus/GRE required (555+ GMAT Focus recommended), essays, 1-page CV, 1 reference, IELTS/TOEFL/Duolingo, virtual interview. Apply by Stage 3 (8 Mar 2027) for scholarship consideration."
  },
  {
    "id": "b482634f-fb8c-5a80-b8bd-3baa7f9868cf",
    "school_id": "53750a3d-8b21-5ce6-b5be-6b45d218d562",
    "name": "Masters in Financial Analysis (MFA)",
    "degree_type": "MS Finance",
    "duration_months": 12,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 2,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": 54950,
    "currency": "GBP",
    "application_fee": 125,
    "official_url": "https://www.london.edu/masters-degrees/masters-in-financial-analysis",
    "notes": "12–16 months for recent graduates (0–2 yrs work-ex) with strong quantitative background. Tuition £54,950 (verified 2027 intake). Same LBS early-career application rounds as MiM."
  },
  {
    "id": "2c05af50-aa03-59d0-81ea-5b2eb8032e28",
    "school_id": "53750a3d-8b21-5ce6-b5be-6b45d218d562",
    "name": "Masters in Analytics and Management (MAM)",
    "degree_type": "MS Analytics",
    "duration_months": 12,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 2,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": 54950,
    "currency": "GBP",
    "application_fee": 125,
    "official_url": "https://www.london.edu/masters-degrees/masters-in-analytics-and-management",
    "notes": "12–16 months combining data analytics, ML, and business management for freshers (0–2 yrs exp). GMAT/GRE required, essays, 1 reference, virtual interview."
  },
  {
    "id": "293a2b34-ea38-5fa4-99b0-4befb7268805",
    "school_id": "cc5e317a-166a-5a4c-a99b-86c55746239e",
    "name": "MSc Management",
    "degree_type": "MiM",
    "duration_months": 12,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 47000,
    "currency": "GBP",
    "application_fee": 125,
    "official_url": "https://www.imperial.ac.uk/business-school/masters/management/",
    "notes": "12 months (optional 16-month extended route). GMAT/GRE optional (recommended to strengthen quant profile). Requires 2 references, personal statement, CV, Kira video interview, IELTS/TOEFL."
  },
  {
    "id": "a89533c7-c630-5777-8f4e-515ca06c8b3f",
    "school_id": "cc5e317a-166a-5a4c-a99b-86c55746239e",
    "name": "MSc Finance",
    "degree_type": "MS Finance",
    "duration_months": 12,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 48500,
    "currency": "GBP",
    "application_fee": 125,
    "official_url": "https://www.imperial.ac.uk/business-school/masters/finance/",
    "notes": "Requires highly quantitative undergraduate degree. GMAT/GRE optional but strongly recommended for non-UK degrees. 2 references, career planning questions, Kira video interview."
  },
  {
    "id": "c3eecba1-2e07-5475-85fc-100f901a144e",
    "school_id": "cc5e317a-166a-5a4c-a99b-86c55746239e",
    "name": "MSc Business Analytics & AI",
    "degree_type": "MS Analytics",
    "duration_months": 12,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 47000,
    "currency": "GBP",
    "application_fee": 125,
    "official_url": "https://www.imperial.ac.uk/business-school/masters/business-analytics/",
    "notes": "Quantitative background (math, stats, CS, engineering) required. GMAT/GRE optional; 2 references, personal statement, CV, English test, online interview."
  },
  {
    "id": "2afabf69-061c-50da-a583-eea9d3437133",
    "school_id": "cc5e317a-166a-5a4c-a99b-86c55746239e",
    "name": "MSc Strategic Marketing",
    "degree_type": "MS Marketing",
    "duration_months": 12,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 44500,
    "currency": "GBP",
    "application_fee": 125,
    "official_url": "https://www.imperial.ac.uk/business-school/masters/strategic-marketing/",
    "notes": "Open to graduates of any discipline. GMAT/GRE optional. 2 references, CV, personal statement, Kira video assessment."
  },
  {
    "id": "490f3e92-1cd0-537b-8bdf-ede4c1a777f1",
    "school_id": "b33030a9-93a6-52e2-9604-9936f81bd507",
    "name": "MSc International Management",
    "degree_type": "MiM",
    "duration_months": 24,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "Bocconi Test"
    ],
    "test_waiver_possible": false,
    "tuition": 37100,
    "currency": "EUR",
    "application_fee": 100,
    "official_url": "https://www.unibocconi.it/en/programs/master-science/international-management",
    "notes": "2-year MSc (€18,550/year × 2 = €37,100). Accepts GMAT, GRE, or Bocconi online test. Requires GPA/transcripts, CV, motivational letter, English B2 certificate (IELTS 6.0 / TOEFL 88)."
  },
  {
    "id": "846eb7dc-9f26-5bbd-ac5d-64048d7d43e5",
    "school_id": "b33030a9-93a6-52e2-9604-9936f81bd507",
    "name": "MSc Finance",
    "degree_type": "MS Finance",
    "duration_months": 24,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "Bocconi Test"
    ],
    "test_waiver_possible": false,
    "tuition": 37100,
    "currency": "EUR",
    "application_fee": 100,
    "official_url": "https://www.unibocconi.it/en/programs/master-science/finance",
    "notes": "€18,550/year × 2. Same central Bocconi MSc international rounds (apply to up to 5 MSc choices in one application)."
  },
  {
    "id": "3588b19f-c1ab-5dc4-b348-66dcc0bdf18d",
    "school_id": "b33030a9-93a6-52e2-9604-9936f81bd507",
    "name": "MSc Data Science & Business Analytics",
    "degree_type": "MS Analytics",
    "duration_months": 24,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "Bocconi Test"
    ],
    "test_waiver_possible": false,
    "tuition": 37100,
    "currency": "EUR",
    "application_fee": 100,
    "official_url": "https://www.unibocconi.it/en/programs/master-science/data-science-and-business-analytics",
    "notes": "€18,550/year × 2. Tracks in Business Analytics and Data Science; strong quant GMAT/GRE expected."
  },
  {
    "id": "bd97395a-c46b-5ff2-aa67-c35f469a236c",
    "school_id": "b33030a9-93a6-52e2-9604-9936f81bd507",
    "name": "MSc Marketing Management",
    "degree_type": "MS Marketing",
    "duration_months": 24,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "Bocconi Test"
    ],
    "test_waiver_possible": false,
    "tuition": 37100,
    "currency": "EUR",
    "application_fee": 100,
    "official_url": "https://www.unibocconi.it/en/programs/master-science/marketing-management",
    "notes": "€18,550/year × 2. Taught in English or Italian; GMAT/GRE/Bocconi test required."
  },
  {
    "id": "d92f5ea4-aef5-5e94-b889-e6db1258bcca",
    "school_id": "e187d75c-90fd-560f-857b-44ddd779a550",
    "name": "MScBA Master in Management",
    "degree_type": "MiM",
    "duration_months": 12,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT"
    ],
    "test_waiver_possible": false,
    "tuition": 28000,
    "currency": "EUR",
    "application_fee": 100,
    "official_url": "https://www.rsm.nl/education/master/msc-programmes/mscba-master-in-management/",
    "notes": "2027–28 non-EEA tuition €28,000 (€2,771 EEA). Designed for non-business research-university grads (>=20 ECTS research methods/stats). Min GMAT Focus 565 for non-Dutch degrees; IELTS 7.0 (min 6.5) / TOEFL 95. Closes at 15 May 2027 OR earlier when 300-application cap is hit."
  },
  {
    "id": "c41ce7eb-4cc0-52bd-87ba-90970fe3b1dd",
    "school_id": "e187d75c-90fd-560f-857b-44ddd779a550",
    "name": "MSc Finance & Investments",
    "degree_type": "MS Finance",
    "duration_months": 12,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT"
    ],
    "test_waiver_possible": false,
    "tuition": 28000,
    "currency": "EUR",
    "application_fee": 100,
    "official_url": "https://www.rsm.nl/education/deadlines/",
    "notes": "Non-EEA tuition €28,000. Note: RSM official deadlines page shows MSc Finance & Investments capacity CLOSED for Sep 2027 early after opening Oct 1, 2026."
  },
  {
    "id": "5316801b-12dd-5864-ba8a-16db02cd38d6",
    "school_id": "e187d75c-90fd-560f-857b-44ddd779a550",
    "name": "MScBA Business Analytics & Management",
    "degree_type": "MS Analytics",
    "duration_months": 12,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT"
    ],
    "test_waiver_possible": false,
    "tuition": 28000,
    "currency": "EUR",
    "application_fee": 100,
    "official_url": "https://www.rsm.nl/education/deadlines/",
    "notes": "Non-EEA tuition €28,000. RSM official deadlines page marks MScBA Business Analytics & Management as CLOSED for Sep 2027 after hitting max capacity."
  },
  {
    "id": "218c631a-6915-5b07-b923-17b38200d3db",
    "school_id": "e187d75c-90fd-560f-857b-44ddd779a550",
    "name": "MSc Marketing Management",
    "degree_type": "MS Marketing",
    "duration_months": 12,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT"
    ],
    "test_waiver_possible": false,
    "tuition": 28000,
    "currency": "EUR",
    "application_fee": 100,
    "official_url": "https://www.rsm.nl/education/deadlines/",
    "notes": "Non-EEA tuition €28,000. Has maximum capacity; apply early via Studielink + RSM OLAF."
  },
  {
    "id": "684e83e5-753c-546d-9092-d655ec14405d",
    "school_id": "24f42213-612d-5549-baf8-73f4f63641f7",
    "name": "International Master in Management",
    "degree_type": "MiM",
    "duration_months": 18,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 13000,
    "currency": "EUR",
    "application_fee": 51,
    "official_url": "https://www.novasbe.unl.pt/en/programs/apply/masters/admission",
    "notes": "2027/28 non-EU base tuition €13,000 (regular 1.5 yr track; +€249 optional scholarship donation; CEMS MIM track €21,999). GMAT/GRE optional. Applications close at 5:00 pm Lisbon time across 5 rounds."
  },
  {
    "id": "ba4a46f7-e419-5db5-9f4d-f4a2758137c0",
    "school_id": "24f42213-612d-5549-baf8-73f4f63641f7",
    "name": "MSc in Finance",
    "degree_type": "MS Finance",
    "duration_months": 18,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 13000,
    "currency": "EUR",
    "application_fee": 51,
    "official_url": "https://www.novasbe.unl.pt/en/programs/apply/masters/admission",
    "notes": "Follows central Nova SBE Master's 5-round admissions calendar (closes 5:00 pm Lisbon time). GMAT/GRE optional."
  },
  {
    "id": "fc7c9961-f8f3-506b-8212-b4db1d931eba",
    "school_id": "24f42213-612d-5549-baf8-73f4f63641f7",
    "name": "MSc in Business Analytics",
    "degree_type": "MS Analytics",
    "duration_months": 18,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 13000,
    "currency": "EUR",
    "application_fee": 51,
    "official_url": "https://www.novasbe.unl.pt/en/programs/apply/masters/admission",
    "notes": "Follows central Nova SBE Master's 5-round admissions calendar. GMAT/GRE optional."
  },
  {
    "id": "0865230a-9a0e-513a-8ea0-8422dc3bdfb7",
    "school_id": "af33d3e9-196c-57b8-ac9b-9102e2f900ca",
    "name": "Master in Management (MiM)",
    "degree_type": "MiM",
    "duration_months": 11,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 2,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "ieGAT"
    ],
    "test_waiver_possible": false,
    "tuition": 42200,
    "currency": "EUR",
    "application_fee": 150,
    "official_url": "https://www.ie.edu/business-school/programs/masters/master-in-management/",
    "notes": "Rolling admissions year-round (recommended before June 2027 for non-EU visa). Accepts GMAT, GRE, or IE's own ieGAT online test. Requires 2 references, CV, Kira assessment, personal interview, TOEFL 100 / IELTS 7.0 / Duolingo 130."
  },
  {
    "id": "c0fce525-72a9-52d0-b615-b5ab6b250377",
    "school_id": "af33d3e9-196c-57b8-ac9b-9102e2f900ca",
    "name": "Master in Finance",
    "degree_type": "MS Finance",
    "duration_months": 10,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 3,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "ieGAT",
      "CFA"
    ],
    "test_waiver_possible": false,
    "tuition": 43500,
    "currency": "EUR",
    "application_fee": 150,
    "official_url": "https://www.ie.edu/business-school/programs/masters/master-in-finance/admissions-fees/",
    "notes": "Sep intake €43,500 (April intake €42,000) + €1,200 IE Foundation contribution. 2 references, 1-page CV, TOEFL 100 / IELTS 7.0 / Duolingo 130, online assessment & interview. Rolling admissions."
  },
  {
    "id": "7e8f83e1-b4ba-562f-9f4e-23429a465327",
    "school_id": "af33d3e9-196c-57b8-ac9b-9102e2f900ca",
    "name": "Master in Business Analytics & Data Science",
    "degree_type": "MS Analytics",
    "duration_months": 11,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "ieGAT"
    ],
    "test_waiver_possible": false,
    "tuition": 42200,
    "currency": "EUR",
    "application_fee": 150,
    "official_url": "https://www.ie.edu/school-science-technology/programs/master-business-analytics-data-science/",
    "notes": "Rolling admissions. Accepts GMAT, GRE, or ieGAT; 2 references, CV, English test (waived if undergrad taught in English), interview."
  },
  {
    "id": "ad8298e3-b681-5bef-b88d-f68e0c92de3c",
    "school_id": "1da317d1-3693-5386-beac-f7d494d9c57e",
    "name": "Master in Management (MiM)",
    "degree_type": "MiM",
    "duration_months": 11,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 2,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "IESE Test"
    ],
    "test_waiver_possible": false,
    "tuition": 55500,
    "currency": "EUR",
    "application_fee": 180,
    "official_url": "https://www.iese.edu/master-in-management/admissions-fees/",
    "notes": "Verified Sep 2027 tuition €55,500 (€10,000 commitment fee + €45,500 tuition). App fee €180. Accepts GMAT, GRE, or IESE Test. TOEFL 100 / IELTS 7.0, essays, CV, transcripts, virtual/in-person interview. Rolling/monthly rounds — check exact round cutoff on portal."
  },
  {
    "id": "c2d1bc29-a7bd-5682-ae67-bd3350e6fa8d",
    "school_id": "1da317d1-3693-5386-beac-f7d494d9c57e",
    "name": "Young Talent Path (Deferred MBA)",
    "degree_type": "Deferred MBA",
    "duration_months": 19,
    "intake": "Sep 2029–2031 (Deferred)",
    "accepts_freshers": true,
    "max_work_exp_years": 0,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "IESE Test"
    ],
    "test_waiver_possible": false,
    "tuition": 112000,
    "currency": "EUR",
    "application_fee": 200,
    "official_url": "https://mba.iese.edu/admissions/young-talent-path/",
    "notes": "Deferred MBA for final-year undergrads or pre-experience Master's students: work 2–4 years before matriculating in Barcelona MBA. Verify exact 2027 YTP deadline on IESE portal."
  },
  {
    "id": "a66fe773-118b-5840-9116-11073a157ef9",
    "school_id": "7a3d11b0-0a90-5832-b056-68d1afda4520",
    "name": "Moelis Advance Access Program (Deferred MBA)",
    "degree_type": "Deferred MBA",
    "duration_months": 21,
    "intake": "Aug 2029–2031",
    "accepts_freshers": true,
    "max_work_exp_years": 0,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": 175940,
    "currency": "USD",
    "application_fee": 100,
    "official_url": "https://mba.wharton.upenn.edu/deferred-admissions/moelis-advance-access-program/",
    "notes": "For final-year undergrads or full-time grad students with no intervening full-time work. Tuition 2 × $87,970/yr. Requires 1 LOR (GMAC Common LOR), 2 short answers + 1 essay, virtual Team-Based Discussion (TBD) + 1-on-1 interview."
  },
  {
    "id": "bd4c8d89-9572-5dbc-8f90-d5f1ac9b0bb6",
    "school_id": "7a3d11b0-0a90-5832-b056-68d1afda4520",
    "name": "Wharton MBA",
    "degree_type": "MBA",
    "duration_months": 21,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": 175940,
    "currency": "USD",
    "application_fee": 275,
    "official_url": "https://mba.wharton.upenn.edu/application-timeline-deadlines/",
    "notes": "No formal work-ex minimum (though freshers usually apply to Moelis Advance Access). 1 LOR (GMAC Common LOR), 2 essays, Team-Based Discussion (TBD) + 1-on-1 interview."
  },
  {
    "id": "2f3726ae-1910-5366-adc7-7599f072906b",
    "school_id": "6ba567fc-5541-5533-a35c-2e328964fb4f",
    "name": "MSc in Management (MiM)",
    "degree_type": "MiM",
    "duration_months": 12,
    "intake": "Jan 2028",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 61803,
    "currency": "SGD",
    "application_fee": 100,
    "official_url": "https://mim.nus.edu.sg/admissions/application-process/",
    "notes": "Single annual January intake (active cycle is Jan 2028). Tuition incl. 9% GST (CEMS MIM double degree is 18 mo, S$75,973). GMAT/GRE optional; IELTS >= 7.0 / TOEFL iBT (waived if undergrad taught in English)."
  },
  {
    "id": "74ec86cb-d2b6-5b93-8304-22b4a1611b9c",
    "school_id": "6ba567fc-5541-5533-a35c-2e328964fb4f",
    "name": "MSc in Finance",
    "degree_type": "MS Finance",
    "duration_months": 16,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 77608,
    "currency": "SGD",
    "application_fee": 100,
    "official_url": "https://mscfin.nus.edu.sg/admissions/application-process/",
    "notes": "AY2027/28 tuition incl. 9% GST. Bachelor's in any discipline; GMAT/GRE optional; motivation letter, CV, transcripts, financial docs, interview by invite."
  },
  {
    "id": "a1d4e443-2d6e-5b8f-bd8e-cdf88f058e1d",
    "school_id": "6ba567fc-5541-5533-a35c-2e328964fb4f",
    "name": "MSc in Business Analytics (MSBA)",
    "degree_type": "MS Analytics",
    "duration_months": 13,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 87550,
    "currency": "SGD",
    "application_fee": 100,
    "official_url": "https://msba.nus.edu.sg/programme/",
    "notes": "Jointly offered by NUS Business School & School of Computing. AY2027/28 tuition incl. 9% GST. Strong math foundation required; quant GRE/GMAT optional but highly recommended."
  },
  {
    "id": "10e25d95-22b6-55bf-888d-69683183ba06",
    "school_id": "6ba567fc-5541-5533-a35c-2e328964fb4f",
    "name": "MSc in Marketing Analytics & Insights",
    "degree_type": "MS Marketing",
    "duration_months": 12,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 77608,
    "currency": "SGD",
    "application_fee": 100,
    "official_url": "https://mscmarketing.nus.edu.sg/admissions/application-process/",
    "notes": "AY2027/28 tuition incl. 9% GST. Work experience not mandatory; GMAT/GRE optional; CV, transcripts, motivation letter, interview by invitation."
  },
  {
    "id": "184afa06-8a51-55b9-8300-1e0fd51e5c0c",
    "school_id": "3e2ab442-a354-522c-a940-e18cdc4decdf",
    "name": "Master in Management (MiM)",
    "degree_type": "MiM",
    "duration_months": 12,
    "intake": "Jul 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 70850,
    "currency": "SGD",
    "application_fee": 100,
    "official_url": "https://www.ntu.edu.sg/admissions/graduate/programme/master-in-management",
    "notes": "AY2027 tuition incl. 9% GST. GMAT/GRE optional; in-person test scores only if submitted. TOEFL iBT > 100 or IELTS > 6.5 if non-English undergrad. Rolling review across 3 rounds."
  },
  {
    "id": "2bb59e46-e546-5780-a6b4-c77eb0055c40",
    "school_id": "3e2ab442-a354-522c-a940-e18cdc4decdf",
    "name": "MSc in Finance",
    "degree_type": "MS Finance",
    "duration_months": 12,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 78480,
    "currency": "SGD",
    "application_fee": 100,
    "official_url": "https://www.ntu.edu.sg/admissions/graduate/programme/master-of-science-in-finance",
    "notes": "AY2027 incl. 9% GST. Fintech or Sustainability electives; GMAT/GRE optional; rolling review across 3 rounds."
  },
  {
    "id": "b94a221d-bd57-5ec0-9e2d-cdf41fdaee03",
    "school_id": "3e2ab442-a354-522c-a940-e18cdc4decdf",
    "name": "MSc in Business Analytics",
    "degree_type": "MS Analytics",
    "duration_months": 12,
    "intake": "Jul 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 75210,
    "currency": "SGD",
    "application_fee": 100,
    "official_url": "https://www.ntu.edu.sg/admissions/graduate/programme/master-of-science-in-business-analytics",
    "notes": "Tracks in Finance, Marketing, or Tech & Ops. AY2027 incl. 9% GST. GMAT/GRE optional; rolling review across 3 rounds."
  },
  {
    "id": "f05134c4-f915-501a-8184-96b275cee415",
    "school_id": "3e2ab442-a354-522c-a940-e18cdc4decdf",
    "name": "MSc in Marketing Science",
    "degree_type": "MS Marketing",
    "duration_months": 12,
    "intake": "Jul 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 73030,
    "currency": "SGD",
    "application_fee": 100,
    "official_url": "https://www.ntu.edu.sg/business/admissions/graduate-studies/msc-marketing-science/admissions",
    "notes": "AY2027 incl. 9% GST. GMAT/GRE optional; TOEFL iBT >= 100 or IELTS >= 6.5. Rolling review across 3 rounds."
  },
  {
    "id": "1c9f78e1-886e-59ad-bd64-e3c3805d54d4",
    "school_id": "be7cc939-79f8-5df8-aac1-1f00c2526773",
    "name": "Master of Science in Management (MiM)",
    "degree_type": "MiM",
    "duration_months": 18,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 3,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "SMU Admissions Test"
    ],
    "test_waiver_possible": false,
    "tuition": 63220,
    "currency": "SGD",
    "application_fee": 100,
    "official_url": "https://masters.smu.edu.sg/programme/msc-in-management",
    "notes": "For non-business grads with 0–3 yrs work-ex. Accepts SMU Admissions Test (S$125) instead of GMAT/GRE. Rolling review Sep 2026 – May 31, 2027."
  },
  {
    "id": "d55d996c-7ee9-5ee8-90bf-3e9e883cc715",
    "school_id": "be7cc939-79f8-5df8-aac1-1f00c2526773",
    "name": "MSc in Applied Finance (MAF)",
    "degree_type": "MS Finance",
    "duration_months": 18,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "SMU Admissions Test"
    ],
    "test_waiver_possible": false,
    "tuition": 63220,
    "currency": "SGD",
    "application_fee": 100,
    "official_url": "https://masters.smu.edu.sg/programme/msc-in-applied-finance",
    "notes": "Fresh graduates welcome. GMAT/GRE or SMU Admissions Test; online interview within 2 weeks of shortlisting."
  },
  {
    "id": "a7e9bef0-7a6e-58dc-a7cf-278136e39a93",
    "school_id": "be7cc939-79f8-5df8-aac1-1f00c2526773",
    "name": "MSc in Quantitative Finance (MQF)",
    "degree_type": "MS Finance",
    "duration_months": 18,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "SMU Admissions Test"
    ],
    "test_waiver_possible": false,
    "tuition": 63220,
    "currency": "SGD",
    "application_fee": 100,
    "official_url": "https://business.smu.edu.sg/master-quantitative-finance",
    "notes": "Strong math rigour required; optional International track with Bayes Business School (London)."
  },
  {
    "id": "a07b4925-5df5-54f1-91e6-f7e279b3bb3e",
    "school_id": "be7cc939-79f8-5df8-aac1-1f00c2526773",
    "name": "Master of IT in Business (MITB) – Data Science & Analytics",
    "degree_type": "MS Analytics",
    "duration_months": 12,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "SMU Admissions Test"
    ],
    "test_waiver_possible": true,
    "tuition": 56680,
    "currency": "SGD",
    "application_fee": 100,
    "official_url": "https://masters.smu.edu.sg/programme/master-of-it-in-business",
    "notes": "Rebranded to Data Science & Analytics (DSA). Undergrad CGPA may substitute for GMAT/GRE/SMU test for eligible applicants. 2 referee reports, personal statement, interview."
  },
  {
    "id": "96742fe5-b2be-5029-b6a3-c7dad737033b",
    "school_id": "e65fcb73-b5a2-5240-81ef-1c1f6a2e76c8",
    "name": "Master of Management",
    "degree_type": "MiM",
    "duration_months": 24,
    "intake": "Jul 2027 (Mid-Year)",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "None",
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": true,
    "tuition": 130496,
    "currency": "AUD",
    "application_fee": 150,
    "official_url": "https://study.unimelb.edu.au/find/courses/graduate/master-of-management/",
    "notes": "2027 international tuition AUD $65,248/yr (2 yrs = AUD $130,496). Start Year (Mar 2027) closed 30 Nov 2026; Mid-Year (Jul 2027) open until 31 May 2027. IELTS 6.5 (min 6.0) / TOEFL 79."
  },
  {
    "id": "583a1949-52d7-5920-a523-c62c2a92f2a2",
    "school_id": "e65fcb73-b5a2-5240-81ef-1c1f6a2e76c8",
    "name": "Master of Management (Finance)",
    "degree_type": "MS Finance",
    "duration_months": 24,
    "intake": "Jul 2027 (Mid-Year)",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "None",
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": true,
    "tuition": 130496,
    "currency": "AUD",
    "application_fee": 150,
    "official_url": "https://study.unimelb.edu.au/find/courses/graduate/master-of-management-finance/",
    "notes": "2027 international tuition AUD $65,248/yr. Mid-Year (Jul 2027) closes 31 May 2027."
  },
  {
    "id": "4638776a-911b-59bd-b24c-c2a7332c0fe5",
    "school_id": "e65fcb73-b5a2-5240-81ef-1c1f6a2e76c8",
    "name": "Master of Management (Marketing)",
    "degree_type": "MS Marketing",
    "duration_months": 24,
    "intake": "Jul 2027 (Mid-Year)",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "None",
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": true,
    "tuition": 130496,
    "currency": "AUD",
    "application_fee": 150,
    "official_url": "https://study.unimelb.edu.au/find/courses/graduate/master-of-management-marketing/",
    "notes": "2027 international tuition AUD $65,248/yr. Mid-Year (Jul 2027) closes 31 May 2027."
  },
  {
    "id": "64b178a3-15a3-5a3a-836b-6635586f9f47",
    "school_id": "e65fcb73-b5a2-5240-81ef-1c1f6a2e76c8",
    "name": "Master of Business Analytics",
    "degree_type": "MS Analytics",
    "duration_months": 12,
    "intake": "Feb 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "None",
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": true,
    "tuition": 68000,
    "currency": "AUD",
    "application_fee": 150,
    "official_url": "https://mbs.edu/degree-programs/master-of-business-analytics",
    "notes": "Melbourne Business School 1-year intensive program. All 5 standard rounds for 2027 closed 7 Dec 2026 (late applications considered case-by-case)."
  },
  {
    "id": "fdcfac13-0514-5f85-91a7-0a8a95bd2878",
    "school_id": "3988c4be-a3fe-5fb1-bff0-01a25217d4d0",
    "name": "Master of Business / Management",
    "degree_type": "MiM",
    "duration_months": 24,
    "intake": "Feb / May / Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 76000,
    "currency": "AUD",
    "application_fee": 0,
    "official_url": "https://coursefinder.uow.edu.au/",
    "notes": "No GMAT/GRE required. 3 trimesters/year (T1: 8 Feb, T2: 17 May, T3: 23 Aug 2027). Rolling international admissions; IELTS 6.5 (min 6.0)."
  },
  {
    "id": "50e54cb3-2bbc-52a7-9f28-ab937de761fd",
    "school_id": "3988c4be-a3fe-5fb1-bff0-01a25217d4d0",
    "name": "Master of Business Analytics",
    "degree_type": "MS Analytics",
    "duration_months": 24,
    "intake": "Feb / May / Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 78000,
    "currency": "AUD",
    "application_fee": 0,
    "official_url": "https://coursefinder.uow.edu.au/",
    "notes": "No GMAT/GRE required. Rolling trimester admissions."
  },
  {
    "id": "4b00432d-d774-5b08-a43c-2e4d7b01ccda",
    "school_id": "3988c4be-a3fe-5fb1-bff0-01a25217d4d0",
    "name": "Master of Applied Finance",
    "degree_type": "MS Finance",
    "duration_months": 24,
    "intake": "Feb / May / Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 78000,
    "currency": "AUD",
    "application_fee": 0,
    "official_url": "https://coursefinder.uow.edu.au/",
    "notes": "No GMAT/GRE required. Rolling trimester admissions."
  },
  {
    "id": "faa8c8bf-d670-5809-bcbd-8f7c3b099385",
    "school_id": "f6638b67-de9f-5ac6-b7e2-35807d949a0f",
    "name": "Master of Business / Management",
    "degree_type": "MiM",
    "duration_months": 18,
    "intake": "Jan / Apr / Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 115000,
    "currency": "AED",
    "application_fee": 0,
    "official_url": "https://www.uowdubai.ac.ae/degrees/masters",
    "notes": "No GMAT/GRE required. Multiple intakes (Jan, Apr, Sep). Rolling admissions; IELTS 6.5 / TOEFL iBT 86."
  },
  {
    "id": "55e00698-aa02-5637-be7d-096bdcc3de1f",
    "school_id": "f6638b67-de9f-5ac6-b7e2-35807d949a0f",
    "name": "Master of Applied Finance",
    "degree_type": "MS Finance",
    "duration_months": 18,
    "intake": "Jan / Apr / Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "None"
    ],
    "test_waiver_possible": true,
    "tuition": 115000,
    "currency": "AED",
    "application_fee": 0,
    "official_url": "https://www.uowdubai.ac.ae/degrees/masters/master-applied-finance",
    "notes": "No GMAT/GRE required. Rolling admissions across Jan, Apr, Sep intakes."
  },
  {
    "id": "77aab760-3688-5a15-bcd0-e3d3571967cc",
    "school_id": "8185ef1b-d8af-5926-9a26-cb21cb3180ad",
    "name": "PGP YL (Post Graduate Programme in Management for Young Leaders)",
    "degree_type": "MBA",
    "duration_months": 20,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 2,
    "tests_accepted": [
      "CAT",
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": 2560000,
    "currency": "INR",
    "application_fee": 2500,
    "official_url": "https://www.isb.edu/programmes/post-graduate-programmes/pgp-yl/application-deadlines",
    "notes": "20-month full-time residential programme at Hyderabad for 0–24 months work-ex (as of Mar 31, 2027). Fee ₹25.60L + GST (~₹29.70L incl. GST & shared housing). Requires test-centre CAT/GMAT/GRE, 3 essays, 1 LOR, 30-min interview + 2 on-the-spot essays."
  },
  {
    "id": "f685f175-2948-5b4d-8074-1962f41f93ff",
    "school_id": "8b246448-50db-59f2-be7e-cde2c2785a7f",
    "name": "MBA (Post Graduate Programme in Management - PGP)",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2750000,
    "currency": "INR",
    "application_fee": 2700,
    "official_url": "https://www.iima.ac.in/academics/mba/admissions",
    "notes": "Domestic candidates apply via CAT 2026 form (no separate college form fee). Overseas Indian/Foreign nationals apply via GMAT (Supernumerary Quota closes 31 Dec 2026). Shortlist via normalized UG discipline buckets + CAT, followed by AWT & PI."
  },
  {
    "id": "f3a0f0c4-eb9e-516d-985b-40c071bcbf42",
    "school_id": "e3ea1170-ecaa-513b-8700-f489be794bbf",
    "name": "MBA (Post Graduate Programme in Management - PGP)",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2600000,
    "currency": "INR",
    "application_fee": 2700,
    "official_url": "https://www.iimb.ac.in/admissions/pgp-admissions",
    "notes": "Apply via CAT 2026 form. Strong weightage on 10th, 12th, graduation, CAT, and work-ex/diversity; followed by WAT & PI."
  },
  {
    "id": "7b78bd92-6089-571f-ad40-d0e57e64d4bd",
    "school_id": "e3ea1170-ecaa-513b-8700-f489be794bbf",
    "name": "MBA (Business Analytics) - PGPBA",
    "degree_type": "MS Analytics",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2600000,
    "currency": "INR",
    "application_fee": 2700,
    "official_url": "https://www.iimb.ac.in/programmes/pgpba",
    "notes": "Opt in via CAT 2026 form. Two-year full-time residential MBA focused on analytics; WAT + PI selection."
  },
  {
    "id": "6509cb9b-74a5-5052-ad96-788de9d12a2a",
    "school_id": "a5394d83-0312-5ebe-809c-824fc8c9883b",
    "name": "MBA (Post Graduate Programme in Management - PGP)",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2700000,
    "currency": "INR",
    "application_fee": 2700,
    "official_url": "https://www.iimcal.ac.in/programs/pgp/admission/admission-policy/admission-procedure-for-domestic-candidates",
    "notes": "Apply via CAT 2026 form. High CAT weightage in Stage-1 shortlist (no graduation or work-ex penalty in Stage 1); WAT + PI in Stage 2."
  },
  {
    "id": "81d9df88-eaa7-5a0a-8de1-f6499040266e",
    "school_id": "83e3098d-c4bc-5258-8f92-79f4439f5e25",
    "name": "MBA (Post Graduate Programme in Management - PGP)",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2075000,
    "currency": "INR",
    "application_fee": 2700,
    "official_url": "https://www.iiml.ac.in/",
    "notes": "Apply via CAT 2026 form; shortlisted candidates fill WAT-PI form post-CAT results."
  },
  {
    "id": "daf9a5f1-dda1-5241-a9a3-547d7a23ff6b",
    "school_id": "c1b38ed1-1e89-56de-a6df-dd078301478c",
    "name": "MBA (Post Graduate Programme in Management - PGP)",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2350000,
    "currency": "INR",
    "application_fee": 2700,
    "official_url": "https://iimk.ac.in/academic-programmes/pgp/admission",
    "notes": "Requires mandatory Stage-1 online pre-interview registration after CAT 2026 results. Aggregate Index Score (50% CAT, 15% 10th, 20% 12th, diversity, work-ex), followed by WAT + PI."
  },
  {
    "id": "f0f16de7-0f67-525c-9cd0-21abf10d7dec",
    "school_id": "c1b38ed1-1e89-56de-a6df-dd078301478c",
    "name": "PGP-Finance (MBA in Finance)",
    "degree_type": "MS Finance",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT",
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": 2350000,
    "currency": "INR",
    "application_fee": 2700,
    "official_url": "https://iimk.ac.in/academic-programmes/Post-Graduate-Programme-in-Finance",
    "notes": "Accepts CAT 2026, test-centre GMAT (incl. Focus), and GRE. Requires Stage-1 online registration post-CAT/score release."
  },
  {
    "id": "b629fe24-17e6-553f-bd8e-74a286fce7d3",
    "school_id": "d4e543c4-ad2d-5a43-b7b7-38c91dd300ae",
    "name": "MBA (Post Graduate Programme in Management - PGP)",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2400000,
    "currency": "INR",
    "application_fee": 2700,
    "official_url": "https://iimidr.ac.in/programmes/academic-programmes/post-graduate-programme-in-management-pgp/pgp-indore-admissions-details/",
    "notes": "Apply via CAT 2026 form. High weightage on Class X & XII marks + CAT score + diversity; followed by PI."
  },
  {
    "id": "ab1706bb-37d4-5e2e-9bb0-604c13b87abe",
    "school_id": "1f1ca336-1453-5661-9bc5-59f7e5972e43",
    "name": "PGDM",
    "degree_type": "PGDM",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 5,
    "tests_accepted": [
      "CAT",
      "GMAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2486000,
    "currency": "INR",
    "application_fee": 2500,
    "official_url": "https://www.spjimr.org/pgdm-admissions/",
    "notes": "Separate SPJIMR form (₹2,500 PGDM; ₹4,000 combined with PGDM-BM). Profile-based & Profile-cum-Score-based shortlists; min CAT 75 sectional / 85 overall; 2-round Group Interviews in Jan–Feb 2027."
  },
  {
    "id": "8a93f6ea-12a0-5228-b0dd-632f8ce513a1",
    "school_id": "1f1ca336-1453-5661-9bc5-59f7e5972e43",
    "name": "PGDM (Business Management) - BM",
    "degree_type": "PGDM",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 5,
    "tests_accepted": [
      "CAT",
      "GMAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2486000,
    "currency": "INR",
    "application_fee": 2500,
    "official_url": "https://www.spjimr.org/pgdm-admissions/",
    "notes": "General management 2-yr residential PGDM. Same CAT/GMAT cutoffs & Group Interview process as PGDM."
  },
  {
    "id": "45e688c1-6a8f-5ee8-9fde-281e639a525b",
    "school_id": "e0a8f4f5-3540-5571-87a4-9f518aa6bcdc",
    "name": "PGDM (Business Management) - BM",
    "degree_type": "PGDM",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "XAT"
    ],
    "test_waiver_possible": false,
    "tuition": 3060000,
    "currency": "INR",
    "application_fee": 2500,
    "official_url": "https://xlri.ac.in/academic-programmes/admission-procedure/overview/xat",
    "notes": "Apply via XAT 2027 portal (₹2,300 XAT + ₹200/programme). XAT exam Jan 3, 2027; GD/PI mid-Feb to mid-Mar 2027."
  },
  {
    "id": "4114eb18-1800-527e-bd9b-32b8e6a8d209",
    "school_id": "e0a8f4f5-3540-5571-87a4-9f518aa6bcdc",
    "name": "PGDM (Human Resource Management) - HRM",
    "degree_type": "PGDM",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "XAT"
    ],
    "test_waiver_possible": false,
    "tuition": 3060000,
    "currency": "INR",
    "application_fee": 2500,
    "official_url": "https://xlri.ac.in/academic-programmes/admission-procedure/overview/xat",
    "notes": "Apply via XAT 2027 portal. Separate cutoffs and GD/PI from BM."
  },
  {
    "id": "c7fda6fb-01f5-5cea-8263-37fbbcbb8722",
    "school_id": "7273ff38-7a3c-563d-86d7-c2cbf6c8bcac",
    "name": "PGDM",
    "degree_type": "PGDM",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2655310,
    "currency": "INR",
    "application_fee": 3000,
    "official_url": "https://mdi.ac.in/admissions/post-graduate-diploma-in-management-pgdm",
    "notes": "Separate MDI form (₹3,000 covers all selected MDI Gurgaon programmes). Stage-1 weights: 65% CAT, 15% academics, 10% diversity, 10% work-ex; followed by GD/WAT/PI."
  },
  {
    "id": "501fe306-c4a0-5754-a707-b72164b3a317",
    "school_id": "7273ff38-7a3c-563d-86d7-c2cbf6c8bcac",
    "name": "PGDM-HRM",
    "degree_type": "PGDM",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2655310,
    "currency": "INR",
    "application_fee": 3000,
    "official_url": "https://mdi.ac.in/admissions/post-graduate-diploma-in-management-pgdm",
    "notes": "Covered under the ₹3,000 common MDI Gurgaon form. CAT-only for domestic candidates."
  },
  {
    "id": "d7738bb8-b510-5f7e-a586-e91ca39029c5",
    "school_id": "7273ff38-7a3c-563d-86d7-c2cbf6c8bcac",
    "name": "PGDM-IB (International Business)",
    "degree_type": "PGDM",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": false,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT",
      "GMAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2600000,
    "currency": "INR",
    "application_fee": 3000,
    "official_url": "https://mdi.ac.in/admissions/post-graduate-diploma-in-management-international-business-pgdm-ib",
    "notes": "NOT fresher-eligible: requires min 1 year work-ex as of Jan 31, 2027 AND a 4-year bachelor's degree. Dual-degree with ESCP/emlyon."
  },
  {
    "id": "744e3e12-c45f-524c-b417-ade396d6ce2c",
    "school_id": "778b2ae4-c781-50bd-b610-95633f866a0b",
    "name": "PGDM",
    "degree_type": "PGDM",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT",
      "XAT",
      "GMAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2300000,
    "currency": "INR",
    "application_fee": 3500,
    "official_url": "https://www.imt.edu/admissions/pgdm/",
    "notes": "Common form covers Ghaziabad, Nagpur, Hyderabad (₹3,500). GMAT scores due Jan 15, 2027; offline CTPI (Critical Thinking + PI) from Jan 8, 2027."
  },
  {
    "id": "e1ca9010-a3f6-54de-bc8b-a4bfc2898718",
    "school_id": "6d297338-706e-577a-b10d-92a7411082b9",
    "name": "PGDM",
    "degree_type": "PGDM",
    "duration_months": 24,
    "intake": "Jul 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT",
      "XAT",
      "GMAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2403000,
    "currency": "INR",
    "application_fee": 2500,
    "official_url": "https://www.imi.edu/delhi/pgdm-admission",
    "notes": "Separate IMI form (₹2,500 + GST). Accepts CAT 2026, XAT 2027, and GMAT. Holistic shortlisting + PI in Jan 2027."
  },
  {
    "id": "a103c7f5-7972-53e9-9706-3091a919449f",
    "school_id": "e06c1889-756c-54bc-b91e-c7c2fbdc5824",
    "name": "MBA (Core)",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT",
      "XAT",
      "GMAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2156000,
    "currency": "INR",
    "application_fee": 2500,
    "official_url": "https://apply.manipal.edu/tapmi",
    "notes": "Tuition ₹21.56L (+ ₹60k alumni/caution deposit). App fee ₹2,500 covers up to 2 programmes. Note: NMAT is accepted for the 6 specialised MBAs, NOT MBA Core. GD + PI in Feb–Mar 2027."
  },
  {
    "id": "4adc271e-a1e7-5152-8991-05f79ce1aa16",
    "school_id": "e06c1889-756c-54bc-b91e-c7c2fbdc5824",
    "name": "MBA – Banking & Financial Services (BKFS)",
    "degree_type": "MS Finance",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT",
      "XAT",
      "GMAT",
      "NMAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2156000,
    "currency": "INR",
    "application_fee": 2500,
    "official_url": "https://apply.manipal.edu/tapmi",
    "notes": "Accepts CAT, XAT, GMAT, and NMAT 2026. Tuition ₹21.56L (+ SBI/BSE training charges). Same Dec 31, 2026 application form."
  },
  {
    "id": "8f09108e-1648-5b6c-bd01-3a066cbee409",
    "school_id": "e06c1889-756c-54bc-b91e-c7c2fbdc5824",
    "name": "MBA – Marketing",
    "degree_type": "MS Marketing",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT",
      "XAT",
      "GMAT",
      "NMAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2156000,
    "currency": "INR",
    "application_fee": 2500,
    "official_url": "https://apply.manipal.edu/tapmi",
    "notes": "Accepts CAT, XAT, GMAT, and NMAT 2026. Covered in common TAPMI portal."
  },
  {
    "id": "c8cd1159-e5fe-5ea9-9792-866c9d1471d9",
    "school_id": "e06c1889-756c-54bc-b91e-c7c2fbdc5824",
    "name": "MBA – AI & Data Science",
    "degree_type": "MS Analytics",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT",
      "XAT",
      "GMAT",
      "NMAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2156000,
    "currency": "INR",
    "application_fee": 2500,
    "official_url": "https://apply.manipal.edu/tapmi",
    "notes": "Requires B.Tech/BE/BCA/B.Sc in CS, IT, AI/ML, Data Science, or related discipline. Accepts CAT, XAT, GMAT, NMAT."
  },
  {
    "id": "b6c125c1-4571-5d42-bdd3-c4173c13961e",
    "school_id": "dedebaef-6107-553c-809d-fb9ddcbf253f",
    "name": "MBA (Core)",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "NMAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2350000,
    "currency": "INR",
    "application_fee": 2000,
    "official_url": "https://nmat.nmims.edu/",
    "notes": "Accepts NMAT by GMAC only (first attempt). Selection: NMAT shortlist → Case Discussion + Personal Interview. Typical cutoff ~208–215."
  },
  {
    "id": "a0aa9fdd-18dd-5da9-84ec-16807a44a83f",
    "school_id": "dedebaef-6107-553c-809d-fb9ddcbf253f",
    "name": "MBA (Business Analytics)",
    "degree_type": "MS Analytics",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "NMAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2200000,
    "currency": "INR",
    "application_fee": 2000,
    "official_url": "https://nmat.nmims.edu/",
    "notes": "Accepts NMAT by GMAC. Quantitative/analytical background preferred; Case Discussion + PI."
  },
  {
    "id": "3745d385-dbf9-5f8a-991e-6698326af9bc",
    "school_id": "c798734a-a57f-5584-a4fd-4606796fca41",
    "name": "Master in Strategy and International Management (SIM)",
    "degree_type": "MiM",
    "duration_months": 18,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": 10673,
    "currency": "CHF",
    "application_fee": 268,
    "official_url": "https://www.unisg.ch/en/studying/admission/admission-master/strategy-and-international-management/",
    "notes": "FT MiM #1 worldwide (2026, 15th time #1). Exceptional ROI: CHF 3,557.50/semester (~CHF 10,672.50 total for 3 semesters). GMAT/GRE accounts for 20% weight; strong academics & extracurriculars required."
  },
  {
    "id": "b07170c5-8cb1-5dec-a72c-57acc0b50c9f",
    "school_id": "9df66cfb-3d20-57ed-a4cf-b80f28cd8cd2",
    "name": "2+2 Deferred MBA",
    "degree_type": "Deferred MBA",
    "duration_months": 24,
    "intake": "Deferred (2-4 yrs)",
    "accepts_freshers": true,
    "max_work_exp_years": 0,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": null,
    "currency": "USD",
    "application_fee": 0,
    "official_url": "https://www.hbs.edu/mba/admissions/application-process/college-students-2-2/2-2-application-process",
    "notes": "M7 flagship deferred MBA for final-year undergrads or direct-entry master's students (like M.Tech). Application fee waived ($0) for 2+2; $1,000 deposit if admitted. 3 essays (~300w each), 2 recommendations."
  },
  {
    "id": "d2ff85a9-b192-5351-a787-340a1c3a74e7",
    "school_id": "5c95b3c8-20b6-5478-b35d-e7eed447dd82",
    "name": "Deferred Enrollment MBA",
    "degree_type": "Deferred MBA",
    "duration_months": 24,
    "intake": "Deferred (1-4 yrs)",
    "accepts_freshers": true,
    "max_work_exp_years": 0,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": null,
    "currency": "USD",
    "application_fee": 100,
    "official_url": "https://www.gsb.stanford.edu/programs/mba/admission/deferred-enrollment",
    "notes": "M7 most selective deferred MBA. Eligible if in final year of bachelor's or direct-entry graduate program without full-time work experience. Reduced $100 fee for deferred applicants."
  },
  {
    "id": "a7c1b2f8-8a0d-549a-af66-1c67476deff6",
    "school_id": "3f4299fd-9905-5daf-b7b7-4cc761ec698e",
    "name": "MBA Early Admission (Deferred)",
    "degree_type": "Deferred MBA",
    "duration_months": 24,
    "intake": "Deferred (2-5 yrs)",
    "accepts_freshers": true,
    "max_work_exp_years": 0,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": null,
    "currency": "USD",
    "application_fee": 0,
    "official_url": "https://mitsloan.mit.edu/mba/admissions/mba-early-admission",
    "notes": "M7 deferred MBA; strong preference for STEM/analytical leadership profiles. Application fee waived ($0). Deferral window 2-5 years."
  },
  {
    "id": "b7d005fc-ec57-54d8-9cc3-63932b60806a",
    "school_id": "3f4299fd-9905-5daf-b7b7-4cc761ec698e",
    "name": "Master of Finance (MFin)",
    "degree_type": "MS Finance",
    "duration_months": 18,
    "intake": "Jul 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 3,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": null,
    "currency": "USD",
    "application_fee": 150,
    "official_url": "https://mitsloan.mit.edu/mfin",
    "notes": "STEM-designated 18-month (or 12-month) flagship quant/corporate finance master's for freshers and early-career grads. Exact 2027 cutoff auto-verified via web sync."
  },
  {
    "id": "1f42c58a-e844-59c9-90f8-dcc4cb6a03d6",
    "school_id": "b1de3a1c-6c77-5d71-a3c0-f44b2d2c20ae",
    "name": "Deferred Enrollment Program",
    "degree_type": "Deferred MBA",
    "duration_months": 24,
    "intake": "Deferred (2-5 yrs)",
    "accepts_freshers": true,
    "max_work_exp_years": 0,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": null,
    "currency": "USD",
    "application_fee": 0,
    "official_url": "https://academics.business.columbia.edu/mba/admissions/deferred-enrollment",
    "notes": "M7 NYC powerhouse. Waived application fee ($0) for deferred enrollment. Deferral 2-5 years."
  },
  {
    "id": "e842c23c-18ad-5f0f-8fcf-05a4a8183885",
    "school_id": "7a6d262d-19a8-562f-9b26-bc1c236cae5b",
    "name": "Kellogg Future Leaders (Deferred MBA)",
    "degree_type": "Deferred MBA",
    "duration_months": 24,
    "intake": "Deferred (2-5 yrs)",
    "accepts_freshers": true,
    "max_work_exp_years": 0,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": null,
    "currency": "USD",
    "application_fee": 0,
    "official_url": "https://www.kellogg.northwestern.edu/programs/full-time-mba/admissions/future-leaders.aspx",
    "notes": "M7 deferred MBA; zero application fee ($0). Also consider Kellogg MS in Management Studies (MSMS) for direct entry."
  },
  {
    "id": "f989b532-2f9b-5f12-ab2e-d8149f62d457",
    "school_id": "735c8901-c29b-59e7-abdb-51e750dd780e",
    "name": "Booth Scholars (Deferred MBA)",
    "degree_type": "Deferred MBA",
    "duration_months": 24,
    "intake": "Deferred (2-5 yrs)",
    "accepts_freshers": true,
    "max_work_exp_years": 0,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": null,
    "currency": "USD",
    "application_fee": 0,
    "official_url": "https://www.chicagobooth.edu/mba/full-time/admissions/chicago-booth-scholars",
    "notes": "M7 analytical/finance powerhouse. Waived application fee ($0). Expected early April 2027 — exact date auto-verified via web sync."
  },
  {
    "id": "667cdb32-e62f-5a04-918e-b81a2941453d",
    "school_id": "735c8901-c29b-59e7-abdb-51e750dd780e",
    "name": "Master in Management (MiM)",
    "degree_type": "MiM",
    "duration_months": 10,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 2,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": true,
    "tuition": null,
    "currency": "USD",
    "application_fee": 100,
    "official_url": "https://www.chicagobooth.edu/masters-in-management",
    "notes": "10-month STEM-eligible MiM from Chicago Booth designed for recent graduates (<=2 yrs work-ex). Exact 2027 rounds auto-verified via web sync."
  },
  {
    "id": "58dda103-ddeb-536d-a915-6a2be258c371",
    "school_id": "144892e6-ba0a-5ea3-b67d-9953176a631c",
    "name": "Silver Scholars MBA",
    "degree_type": "Deferred MBA",
    "duration_months": 36,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 0,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": null,
    "currency": "USD",
    "application_fee": 250,
    "official_url": "https://som.yale.edu/programs/mba/admissions/silver-scholars",
    "notes": "Unique structure: start Year 1 of MBA right after graduation, complete a full 1-year paid internship, then return for Year 2. Sliding-scale app fee up to $250."
  },
  {
    "id": "83574426-75c9-5490-8e3c-a3bded720dbe",
    "school_id": "cccfc09d-56dc-5cdd-b44e-7584d3623988",
    "name": "Accelerated Access (Deferred MBA)",
    "degree_type": "Deferred MBA",
    "duration_months": 24,
    "intake": "Deferred (2-5 yrs)",
    "accepts_freshers": true,
    "max_work_exp_years": 0,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": null,
    "currency": "USD",
    "application_fee": 0,
    "official_url": "https://mba.haas.berkeley.edu/admissions/accelerated-access",
    "notes": "Top Silicon Valley / tech & entrepreneurship MBA deferred track for final-year undergrads and direct-entry graduate students."
  },
  {
    "id": "23487310-a878-58be-87d8-c339ccde1a8f",
    "school_id": "dceeccf4-4e37-52dc-a405-c4151a024cea",
    "name": "Future Year Scholars (Deferred MBA)",
    "degree_type": "Deferred MBA",
    "duration_months": 24,
    "intake": "Deferred (2-5 yrs)",
    "accepts_freshers": true,
    "max_work_exp_years": 0,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "MCAT",
      "LSAT"
    ],
    "test_waiver_possible": true,
    "tuition": null,
    "currency": "USD",
    "application_fee": 0,
    "official_url": "https://www.darden.virginia.edu/mba/admissions/future-year-scholars",
    "notes": "Renowned case-method MBA; accepts GMAT/GRE/test waiver option for strong quant backgrounds. Two deferred rounds."
  },
  {
    "id": "31b96f71-1fc2-5f38-88b2-050b2c05e139",
    "school_id": "a25ae845-e7d3-55e2-9a05-d1ce2e55e30b",
    "name": "Deferred MBA",
    "degree_type": "Deferred MBA",
    "duration_months": 24,
    "intake": "Deferred (2-5 yrs)",
    "accepts_freshers": true,
    "max_work_exp_years": 0,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": null,
    "currency": "USD",
    "application_fee": 0,
    "official_url": "https://michiganross.umich.edu/graduate/full-time-mba/admissions/deferred-admission",
    "notes": "Action-based learning MBA (MAP). Strong consulting, tech, and operations placements."
  },
  {
    "id": "94125cc0-7367-5ef8-ba51-aae69325e9b7",
    "school_id": "30ffb473-9f35-5b50-b2c2-4049cce7d018",
    "name": "MSc in Financial Economics (MFE)",
    "degree_type": "MS Finance",
    "duration_months": 9,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 3,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": 66690,
    "currency": "GBP",
    "application_fee": 150,
    "official_url": "https://www.sbs.ox.ac.uk/programmes/degrees/msc-financial-economics",
    "notes": "World-top pre-experience finance master's (9 months, Sep-Jun). 2027 tuition £66,690. GMAT/GRE required; IELTS 7.5 / TOEFL 110; 500-word personal statement. Exact 2027 stage dates auto-verified via web sync."
  },
  {
    "id": "26fbff6f-58b7-5dc2-9063-da8a79a42fdb",
    "school_id": "d5bd7b6a-3a18-56c7-94b8-a02fbcdad0e6",
    "name": "MPhil in Management",
    "degree_type": "MiM",
    "duration_months": 9,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 1,
    "tests_accepted": [
      "Optional"
    ],
    "test_waiver_possible": true,
    "tuition": null,
    "currency": "GBP",
    "application_fee": 85,
    "official_url": "https://www.jbs.cam.ac.uk/programmes/mphil-management/",
    "notes": "Designed specifically for non-business graduates (engineering, science, humanities) with <1 yr full-time work experience. GMAT/GRE not required. Auto-verified via web sync."
  },
  {
    "id": "b0516bcc-c56d-5e16-8201-1bc8a38adb1d",
    "school_id": "f99d0d3a-3115-5e44-b386-a3c045ac5dbb",
    "name": "MSc Management",
    "degree_type": "MiM",
    "duration_months": 12,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 2,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": null,
    "currency": "GBP",
    "application_fee": 95,
    "official_url": "https://www.lse.ac.uk/study-at-lse/graduate/msc-management",
    "notes": "Rolling admissions until full; apply early. Funding consideration deadline ~22 Apr 2027."
  },
  {
    "id": "1fd7655f-e27c-529a-ae24-2b7228b99122",
    "school_id": "f99d0d3a-3115-5e44-b386-a3c045ac5dbb",
    "name": "MSc Finance (Full-Time)",
    "degree_type": "MS Finance",
    "duration_months": 10,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": 3,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": null,
    "currency": "GBP",
    "application_fee": 95,
    "official_url": "https://www.lse.ac.uk/study-at-lse/graduate/msc-finance-full-time",
    "notes": "Premier London IB & Asset Management feeder. Rolling admissions; GMAT/GRE required for non-UK degrees."
  },
  {
    "id": "d5577afc-c985-5afa-991c-f2314ffd809a",
    "school_id": "b8c5c4b9-1ab7-504c-a2e3-2f809ca75862",
    "name": "Master in Management (MiM)",
    "degree_type": "MiM",
    "duration_months": 21,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE",
      "TM-BASE"
    ],
    "test_waiver_possible": false,
    "tuition": null,
    "currency": "EUR",
    "application_fee": 100,
    "official_url": "https://www.whu.edu/en/programs/master-in-management/",
    "notes": "Germany's #1 private business school (FT Top 20 MiM worldwide). Strong MBB consulting & startup founder network. Rolling admissions; verify non-EU cutoff via web sync."
  },
  {
    "id": "9da94e17-aba0-5419-9bda-b160b44b259c",
    "school_id": "2adde8a8-71f6-5d03-924c-de8312342b9e",
    "name": "Mannheim Master in Management (MMM)",
    "degree_type": "MiM",
    "duration_months": 24,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": 6000,
    "currency": "EUR",
    "application_fee": 0,
    "official_url": "https://www.bwl.uni-mannheim.de/en/programs/mmm/",
    "notes": "Triple-accredited German public university (~€1,500/sem non-EU tuition in Baden-Württemberg). Massive ROI. Exact 2027 window auto-verified via web sync."
  },
  {
    "id": "2bfa0273-7dd0-5c79-aff7-4caeb6c688b1",
    "school_id": "16e71a15-e314-5cbc-99e4-7d12ed1edc66",
    "name": "MSc in Business & Management",
    "degree_type": "MiM",
    "duration_months": 24,
    "intake": "Aug 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": null,
    "currency": "SEK",
    "application_fee": 900,
    "official_url": "https://www.hhs.se/en/education/msc/mbm/",
    "notes": "Nordic #1 business school (FT Top 20 MiM). Exact Jan 2027 application deadline auto-verified via web sync."
  },
  {
    "id": "efaa9bc8-3a18-5161-938d-ada8bd21f377",
    "school_id": "7b78a506-b1fb-5d5a-b0b4-7f44114d9234",
    "name": "MSc in International Business (CEMS Eligible)",
    "degree_type": "MiM",
    "duration_months": 24,
    "intake": "Sep 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": true,
    "tuition": null,
    "currency": "EUR",
    "application_fee": 100,
    "official_url": "https://www.cbs.dk/en/study/graduate",
    "notes": "Triple-accredited Nordic leader with CEMS MIM dual-degree pathway. Exact non-EU deadline auto-verified via web sync."
  },
  {
    "id": "4c4c86ae-61e1-5391-81f5-4dd4c97b1ef7",
    "school_id": "9cdab73c-52a9-5f57-b415-907c8ec5bd88",
    "name": "MBA (Full-Time)",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jul 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 260300,
    "currency": "INR",
    "application_fee": 1000,
    "official_url": "https://www.fms.edu",
    "notes": "Highest ROI B-school in India (~₹2.60L total fee for 2027-29; avg CTC ~₹32+ LPA). 0% weightage to work experience -> extremely fresher-friendly! Separate form required alongside CAT."
  },
  {
    "id": "376d060f-3c85-550d-8371-9ede146812a5",
    "school_id": "5dd7fade-8170-5b4d-95aa-594690bf143d",
    "name": "MBA (International Business)",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jul 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2180000,
    "currency": "INR",
    "application_fee": 3000,
    "official_url": "https://www.iift.ac.in",
    "notes": "Premier trade, finance & consulting B-school under Ministry of Commerce. Accepts CAT 2026 via separate IIFT form (₹3,000 for IB)."
  },
  {
    "id": "0539d5e3-038f-555b-92e2-3ba735673dea",
    "school_id": "5dd7fade-8170-5b4d-95aa-594690bf143d",
    "name": "MBA (Business Analytics)",
    "degree_type": "MS Analytics",
    "duration_months": 24,
    "intake": "Jul 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 1787000,
    "currency": "INR",
    "application_fee": 2000,
    "official_url": "https://www.iift.ac.in",
    "notes": "Quantitative analytics MBA at IIFT Delhi campus. Accepts CAT 2026; separate ₹2,000 form."
  },
  {
    "id": "d1cb7096-07cf-51fe-88d9-cc31b1d2c774",
    "school_id": "a35637e6-bb50-587a-b741-456123e294d6",
    "name": "MBA & MBA (Operations & Supply Chain)",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2100000,
    "currency": "INR",
    "application_fee": 2000,
    "official_url": "https://iimmumbai.ac.in",
    "notes": "NIRF Top 10 & India's #1 Operations/Supply Chain B-school in Mumbai. Full-time MBA form opens post-CAT results (auto-verified via web sync)."
  },
  {
    "id": "cf8bc574-5e66-54b8-81ac-95fa1d9f789b",
    "school_id": "da51603b-9468-5690-b8b3-760eadc1c6b5",
    "name": "PGP (MBA)",
    "degree_type": "PGDM",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2618000,
    "currency": "INR",
    "application_fee": 0,
    "official_url": "https://www.iimshillong.ac.in",
    "notes": "Oldest non-BLACKI IIM with strong consulting & finance placements. Selected via CAT 2026 registration; shortlist post-CAT results."
  },
  {
    "id": "59921477-5d83-5ca2-8d91-996c92e4b9e8",
    "school_id": "4a788152-83c9-54ef-b8f9-7d2b923599b9",
    "name": "MBA & MBA (Telecom)",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jul 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 1200000,
    "currency": "INR",
    "application_fee": 1600,
    "official_url": "https://dms.iitd.ac.in",
    "notes": "NIRF Top 5 Management school in India; high ROI (~₹12L fee) & strong tech/consulting/ops roles. Accepts CAT 2026; opens post-CAT results."
  },
  {
    "id": "736201ad-0d48-5b32-b2f2-d12ae8de72dd",
    "school_id": "8fde331e-b33f-555c-988b-0faa440369ba",
    "name": "MBA",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jul 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 1460000,
    "currency": "INR",
    "application_fee": 1600,
    "official_url": "https://www.som.iitb.ac.in",
    "notes": "Top IIT B-school with small batch size (~150), high ROI, and top FMCG/Consulting/Tech placements. Post-CAT form closes late Jan 2027 (auto-verified via web sync)."
  },
  {
    "id": "36f96602-c29b-5141-af3b-d4da4d907bb0",
    "school_id": "02f23f00-8e29-5dd0-ab38-7cb667dbff7e",
    "name": "MBA",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jul 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT",
      "GMAT",
      "GRE"
    ],
    "test_waiver_possible": false,
    "tuition": 2765000,
    "currency": "INR",
    "application_fee": 1500,
    "official_url": "https://www.bitsom.edu.in",
    "notes": "Fast-rising holistic-admissions MBA backed by BITS Pilani; accepts CAT, GMAT, or GRE with global visiting faculty (Wharton, NYU, Kellogg)."
  },
  {
    "id": "07e320c2-bab6-54e2-a0fc-5b3400793891",
    "school_id": "8d607a02-7c67-57ed-875a-d46c626aa030",
    "name": "PGDM-C (Strategic Marketing & Communications)",
    "degree_type": "PGDM",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT",
      "XAT",
      "GMAT",
      "MICAT"
    ],
    "test_waiver_possible": false,
    "tuition": 2600000,
    "currency": "INR",
    "application_fee": 2500,
    "official_url": "https://www.mica.ac.in",
    "notes": "India's premier brand management, marketing & digital communications B-school. Requires CAT/XAT/GMAT + MICAT."
  },
  {
    "id": "e863e880-0f4e-56cd-904f-79a53329b78e",
    "school_id": "4248a2d6-b38a-524c-9dc1-6c0081b2051f",
    "name": "MBA (Flagship)",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "SNAP"
    ],
    "test_waiver_possible": false,
    "tuition": 2650000,
    "currency": "INR",
    "application_fee": 1000,
    "official_url": "https://www.sibmpune.edu.in",
    "notes": "Flagship Symbiosis B-school (NIRF Top 15). Admission strictly via SNAP 2026 + separate ₹1,000 SIBM Pune institute fee."
  },
  {
    "id": "d820184c-5d66-5fac-b968-8138ad3dd99a",
    "school_id": "5c63eb3b-1593-5d12-8299-cb2c10803ac1",
    "name": "MBA (Core / Business Analytics)",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "SNAP"
    ],
    "test_waiver_possible": false,
    "tuition": 2550000,
    "currency": "INR",
    "application_fee": 1000,
    "official_url": "https://www.scmhrd.edu",
    "notes": "AACSB-accredited Symbiosis flagship known for HR, Marketing, Finance & Business Analytics. Via SNAP 2026."
  },
  {
    "id": "ccc4cc15-ddb1-5207-87df-447d1e4a1840",
    "school_id": "f9643811-2c02-53b8-b79d-9678c097ee99",
    "name": "MMS (Master of Management Studies)",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jul 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "MAH-MBA CET",
      "CAT",
      "CMAT"
    ],
    "test_waiver_possible": false,
    "tuition": 600000,
    "currency": "INR",
    "application_fee": 1200,
    "official_url": "https://jbims.edu",
    "notes": "'CEO Factory' in South Mumbai; ~₹6L total fee with Tier-1 IB/Finance placements. CAP counselling opens post MAH-MBA CET 2027 (auto-verified via web sync)."
  },
  {
    "id": "b0b2d5e9-3883-5282-9103-7d62836e4cea",
    "school_id": "e6a56956-c3d3-5bb4-b9b3-61336d49f065",
    "name": "MA in HRM & Labour Relations",
    "degree_type": "Other",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT"
    ],
    "test_waiver_possible": false,
    "tuition": 240000,
    "currency": "INR",
    "application_fee": 1000,
    "official_url": "https://admissions.tiss.edu",
    "notes": "India's top HR program alongside XLRI; ultra-high ROI (~₹2.4L fee). Admits via CAT 2026 score + TISS application (auto-verified via web sync)."
  },
  {
    "id": "20cb48e5-aecf-56a8-b577-685ecd2bd8d8",
    "school_id": "09f87113-4e00-556f-a190-f0a7ab330204",
    "name": "MBA — Business Management (BM)",
    "degree_type": "MBA",
    "duration_months": 24,
    "intake": "Jun 2027",
    "accepts_freshers": true,
    "max_work_exp_years": null,
    "tests_accepted": [
      "CAT",
      "XAT",
      "GMAT",
      "XGMT"
    ],
    "test_waiver_possible": false,
    "tuition": 2230000,
    "currency": "INR",
    "application_fee": 1700,
    "official_url": "https://xim.edu.in",
    "notes": "Strong legacy Tier-2 Indian B-school accepting CAT, XAT, GMAT, and XGMT. Exact cutoff auto-verified via web sync."
  }
];

const SEED_DEADLINES: Deadline[] = [
  {
    "id": "3ab403e3-e70d-5451-b3ba-5cb240c97ec7",
    "program_id": "960f00b7-c08e-5224-945a-47cdbce4d393",
    "round_label": "Round 1",
    "deadline_at": "2026-10-07T12:00:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hec.edu/en/master-s-programs/master-management",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "1e90632d-c493-5f9d-98ab-b5b15f5687b5",
    "program_id": "960f00b7-c08e-5224-945a-47cdbce4d393",
    "round_label": "Round 2",
    "deadline_at": "2026-11-26T12:00:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hec.edu/en/master-s-programs/master-management",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "8ea68397-a689-50dc-b0f4-cdd4cfbf70d5",
    "program_id": "960f00b7-c08e-5224-945a-47cdbce4d393",
    "round_label": "Round 3",
    "deadline_at": "2027-02-17T12:00:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hec.edu/en/master-s-programs/master-management",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "1fdd7b39-5952-5025-9fb5-94a801917e23",
    "program_id": "960f00b7-c08e-5224-945a-47cdbce4d393",
    "round_label": "Round 4",
    "deadline_at": "2027-04-28T12:00:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hec.edu/en/master-s-programs/master-management",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "0954364b-035a-5eb7-bfd1-7d320c8406ec",
    "program_id": "6f3d3a69-1b8a-5983-859a-cfb5bd9cc54c",
    "round_label": "Round 1",
    "deadline_at": "2026-10-07T12:00:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hec.edu/en/masters-programs/msc-international-finance/admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "04103c53-d0b0-5d8e-8350-596ab12be6b5",
    "program_id": "6f3d3a69-1b8a-5983-859a-cfb5bd9cc54c",
    "round_label": "Round 2",
    "deadline_at": "2026-11-26T12:00:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hec.edu/en/masters-programs/msc-international-finance/admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "fce2b2a1-0c69-5551-839e-ad5bcf84d2e5",
    "program_id": "6f3d3a69-1b8a-5983-859a-cfb5bd9cc54c",
    "round_label": "Round 3",
    "deadline_at": "2027-02-17T12:00:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hec.edu/en/masters-programs/msc-international-finance/admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "2c42ddaf-43c6-5365-b76a-f5ed278712b3",
    "program_id": "6f3d3a69-1b8a-5983-859a-cfb5bd9cc54c",
    "round_label": "Round 4",
    "deadline_at": "2027-04-28T12:00:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hec.edu/en/masters-programs/msc-international-finance/admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "90f9ea96-d7b8-57fb-a82f-e1bb66bdfa95",
    "program_id": "c0d3ed12-8f61-5492-b80f-199404609675",
    "round_label": "Round 1",
    "deadline_at": "2026-10-07T12:00:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hec.edu/en/master-s-programs/master-science-data-science-ai-business-x-hec",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "14684625-7cad-5818-8506-1bced350dc41",
    "program_id": "c0d3ed12-8f61-5492-b80f-199404609675",
    "round_label": "Round 2",
    "deadline_at": "2026-11-26T12:00:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hec.edu/en/master-s-programs/master-science-data-science-ai-business-x-hec",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "f44181eb-2616-5397-a9b1-13cb59afbaf8",
    "program_id": "c0d3ed12-8f61-5492-b80f-199404609675",
    "round_label": "Round 3",
    "deadline_at": "2027-02-17T12:00:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hec.edu/en/master-s-programs/master-science-data-science-ai-business-x-hec",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "2ce3c271-865f-5f6d-a58e-1851efa97fac",
    "program_id": "c0d3ed12-8f61-5492-b80f-199404609675",
    "round_label": "Round 4",
    "deadline_at": "2027-04-28T12:00:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hec.edu/en/master-s-programs/master-science-data-science-ai-business-x-hec",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "272892dd-b065-556d-a752-4f9e6d347ddc",
    "program_id": "7661885a-6d9f-519d-a023-fba1f2c2ff94",
    "round_label": "Round 1",
    "deadline_at": "2026-10-07T12:00:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hec.edu/en/master-s-programs/master-marketing",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "a7e7634a-bf92-5d03-ad91-256b24d64b43",
    "program_id": "7661885a-6d9f-519d-a023-fba1f2c2ff94",
    "round_label": "Round 2",
    "deadline_at": "2026-11-26T12:00:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hec.edu/en/master-s-programs/master-marketing",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "9d051ab6-c0f2-5952-944c-ac1f9feae880",
    "program_id": "7661885a-6d9f-519d-a023-fba1f2c2ff94",
    "round_label": "Round 3",
    "deadline_at": "2027-02-17T12:00:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hec.edu/en/master-s-programs/master-marketing",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "743a17e8-e650-56d2-af81-7462aa2efb74",
    "program_id": "7661885a-6d9f-519d-a023-fba1f2c2ff94",
    "round_label": "Round 4",
    "deadline_at": "2027-04-28T12:00:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hec.edu/en/master-s-programs/master-marketing",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "5d6e6df6-7d5c-5e83-aa09-9be01434e3a8",
    "program_id": "b5b1ad50-7b15-5915-b5f0-b5816719b198",
    "round_label": "Round 2 / 3 (Tracker)",
    "deadline_at": "2027-02-17T12:00:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.essec.edu/en/program/mim/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "9edc372d-d3b1-5233-a35c-1efc7801b44c",
    "program_id": "b5b1ad50-7b15-5915-b5f0-b5816719b198",
    "round_label": "Final Round (Verify)",
    "deadline_at": null,
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://www.essec.edu/en/program/mim/",
    "last_verified_at": null
  },
  {
    "id": "bba95ecc-1aec-54e9-8e2b-434cce8dc400",
    "program_id": "d0394308-dd03-5eda-8a36-6dcfbfde5b52",
    "round_label": "Round 1",
    "deadline_at": "2026-10-14T12:00:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.essec.edu/en/program/master-in-finance/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "44e5a015-ce28-579a-b610-488b23f4e71f",
    "program_id": "d0394308-dd03-5eda-8a36-6dcfbfde5b52",
    "round_label": "Round 2",
    "deadline_at": "2027-01-06T12:00:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.essec.edu/en/program/master-in-finance/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "fd076432-d4de-53c0-92a5-c8dab3f5b3a1",
    "program_id": "d0394308-dd03-5eda-8a36-6dcfbfde5b52",
    "round_label": "Round 3",
    "deadline_at": "2027-02-15T12:00:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.essec.edu/en/program/master-in-finance/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "146c59aa-6a88-5a93-9a64-d2e54685ea84",
    "program_id": "d0394308-dd03-5eda-8a36-6dcfbfde5b52",
    "round_label": "Round 4",
    "deadline_at": "2027-04-26T12:00:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.essec.edu/en/program/master-in-finance/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "63c8dfe7-3cbd-5840-a2ea-312da064cc8a",
    "program_id": "cc21b493-8d98-594f-bc68-59e2191a1e16",
    "round_label": "Round 1",
    "deadline_at": "2026-10-14T12:00:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.essec.edu/en/program/master-data-sciences-business-analytics/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "b8076163-6039-541d-9983-ecb118485358",
    "program_id": "cc21b493-8d98-594f-bc68-59e2191a1e16",
    "round_label": "Round 2",
    "deadline_at": "2027-01-06T12:00:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.essec.edu/en/program/master-data-sciences-business-analytics/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "49e1d830-8cc7-57e9-bac3-13f1afc426e1",
    "program_id": "cc21b493-8d98-594f-bc68-59e2191a1e16",
    "round_label": "Round 3",
    "deadline_at": "2027-02-17T12:00:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.essec.edu/en/program/master-data-sciences-business-analytics/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "6d2d4c2a-a0a8-5393-84db-95262dfc1907",
    "program_id": "cc21b493-8d98-594f-bc68-59e2191a1e16",
    "round_label": "Round 4",
    "deadline_at": "2027-04-26T12:00:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.essec.edu/en/program/master-data-sciences-business-analytics/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "d672590b-75ec-5d5a-854e-6698f1758770",
    "program_id": "2cbe69af-9b6d-5355-af1d-681faf745974",
    "round_label": "Round 1",
    "deadline_at": "2026-10-19T12:00:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.essec.edu/en/program/msc-marketing-management-digital/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "0c16f278-25dd-5ccd-b03c-dc61486eb1a3",
    "program_id": "2cbe69af-9b6d-5355-af1d-681faf745974",
    "round_label": "Round 2",
    "deadline_at": "2027-01-08T12:00:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.essec.edu/en/program/msc-marketing-management-digital/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "219ba195-5a9d-5999-89c7-75f1d89f68a4",
    "program_id": "2cbe69af-9b6d-5355-af1d-681faf745974",
    "round_label": "Round 3",
    "deadline_at": "2027-03-08T12:00:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.essec.edu/en/program/msc-marketing-management-digital/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "4b1159ec-9fe9-556e-a6d0-958152b016bb",
    "program_id": "2cbe69af-9b6d-5355-af1d-681faf745974",
    "round_label": "Round 4",
    "deadline_at": "2027-04-30T12:00:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.essec.edu/en/program/msc-marketing-management-digital/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "8b54fa28-1b14-52b8-a446-337c17459c61",
    "program_id": "1fc9f6eb-2419-5be2-8a2a-10ac5741df8d",
    "round_label": "Round 1",
    "deadline_at": "2026-10-22T23:59:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://escp.eu/programmes/master-in-management/pre-master-year",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "c00613a6-158b-5ee4-9c47-defaf13c01d7",
    "program_id": "1fc9f6eb-2419-5be2-8a2a-10ac5741df8d",
    "round_label": "Round 2",
    "deadline_at": "2027-01-14T23:59:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://escp.eu/programmes/master-in-management/pre-master-year",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "432e5890-732e-517e-a381-1faa8956c61e",
    "program_id": "1fc9f6eb-2419-5be2-8a2a-10ac5741df8d",
    "round_label": "Round 3",
    "deadline_at": "2027-03-11T23:59:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://escp.eu/programmes/master-in-management/pre-master-year",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "44f0cf37-b417-581c-8e96-7126805d6c3f",
    "program_id": "1fc9f6eb-2419-5be2-8a2a-10ac5741df8d",
    "round_label": "Round 4 (Non-French degrees)",
    "deadline_at": "2027-05-04T23:59:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://escp.eu/programmes/master-in-management/pre-master-year",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "ddb44abe-9997-5ef5-a223-fd10e43a07cb",
    "program_id": "4541fbce-0853-5062-ba40-1ca1fbfc66ac",
    "round_label": "Session 1",
    "deadline_at": "2027-01-06T23:59:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://escp.eu/programmes/specialised-masters-MSc/MSc-finance",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "56e8e6b7-56ad-5e2c-aeba-5f890f2959c4",
    "program_id": "4541fbce-0853-5062-ba40-1ca1fbfc66ac",
    "round_label": "Session 2",
    "deadline_at": "2027-02-15T23:59:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://escp.eu/programmes/specialised-masters-MSc/MSc-finance",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "af42a5bf-d9f4-5cfe-92a0-1669a6357c10",
    "program_id": "4541fbce-0853-5062-ba40-1ca1fbfc66ac",
    "round_label": "Session 3",
    "deadline_at": "2027-03-30T23:59:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://escp.eu/programmes/specialised-masters-MSc/MSc-finance",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "b2f984dc-bfca-5baf-bea8-bcfafa07355e",
    "program_id": "4541fbce-0853-5062-ba40-1ca1fbfc66ac",
    "round_label": "Session 4",
    "deadline_at": "2027-06-02T23:59:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://escp.eu/programmes/specialised-masters-MSc/MSc-finance",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "dd7b91e0-35d0-5d27-b738-fdf2e79509b4",
    "program_id": "f16fc402-3eb2-5dc8-90b8-593dd3f50a99",
    "round_label": "Session 1",
    "deadline_at": "2027-01-06T23:59:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://escp.eu/programmes/specialised-masters-MSc/MSc-in-Business-Analytics-in-AI",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "55ac1c94-0881-5bd5-8b15-97c769269e39",
    "program_id": "f16fc402-3eb2-5dc8-90b8-593dd3f50a99",
    "round_label": "Session 2",
    "deadline_at": "2027-02-15T23:59:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://escp.eu/programmes/specialised-masters-MSc/MSc-in-Business-Analytics-in-AI",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "b292b46f-f51c-5aa9-b674-4758cab3b99a",
    "program_id": "f16fc402-3eb2-5dc8-90b8-593dd3f50a99",
    "round_label": "Session 3",
    "deadline_at": "2027-03-30T23:59:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://escp.eu/programmes/specialised-masters-MSc/MSc-in-Business-Analytics-in-AI",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "0c5ebf14-d63b-5b44-9a2b-5024ad3d23a4",
    "program_id": "f16fc402-3eb2-5dc8-90b8-593dd3f50a99",
    "round_label": "Session 4",
    "deadline_at": "2027-06-02T23:59:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://escp.eu/programmes/specialised-masters-MSc/MSc-in-Business-Analytics-in-AI",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "24245d96-8746-58db-9a30-b32ec7964173",
    "program_id": "4ac5893a-e281-5b1b-a87f-8db1cf67fd20",
    "round_label": "Round 3",
    "deadline_at": "2027-01-10T23:59:00+00:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://escp.eu/programmes/specialised-masters-MSc/MSc-in-marketing-and-creativity",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "e385e00b-f8f3-5351-b10d-92d355e4c0ef",
    "program_id": "4ac5893a-e281-5b1b-a87f-8db1cf67fd20",
    "round_label": "Round 4",
    "deadline_at": "2027-03-07T23:59:00+00:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://escp.eu/programmes/specialised-masters-MSc/MSc-in-marketing-and-creativity",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "c819f23d-55a7-5707-83bb-f13fb9d31188",
    "program_id": "4ac5893a-e281-5b1b-a87f-8db1cf67fd20",
    "round_label": "Round 5",
    "deadline_at": "2027-04-11T23:59:00+01:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://escp.eu/programmes/specialised-masters-MSc/MSc-in-marketing-and-creativity",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "bea7fc8c-3c5c-560b-9326-6fc51b02cf2f",
    "program_id": "4ac5893a-e281-5b1b-a87f-8db1cf67fd20",
    "round_label": "Round 6 (Final <240 ECTS)",
    "deadline_at": "2027-05-09T23:59:00+01:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://escp.eu/programmes/specialised-masters-MSc/MSc-in-marketing-and-creativity",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "14951a76-a3cd-529e-9676-c2eeae262a24",
    "program_id": "c6d062fa-2886-509f-945c-3ed2946aaee2",
    "round_label": "Round 1",
    "deadline_at": "2026-10-06T23:59:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.insead.edu/master-programmes/master-management/admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "bb4d5d5d-a980-59ff-939c-076a373d852a",
    "program_id": "c6d062fa-2886-509f-945c-3ed2946aaee2",
    "round_label": "Round 2",
    "deadline_at": "2026-12-08T23:59:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.insead.edu/master-programmes/master-management/admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "eeebba7f-946d-5aea-8629-920358026f41",
    "program_id": "c6d062fa-2886-509f-945c-3ed2946aaee2",
    "round_label": "Round 3",
    "deadline_at": "2027-02-23T23:59:00+01:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.insead.edu/master-programmes/master-management/admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "227da81b-ed6c-5f38-a21b-63fc8b1129b8",
    "program_id": "c6d062fa-2886-509f-945c-3ed2946aaee2",
    "round_label": "Round 4",
    "deadline_at": "2027-04-27T23:59:00+02:00",
    "timezone": "Europe/Paris",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.insead.edu/master-programmes/master-management/admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "49923d60-583b-514f-be58-c8cc04d736e9",
    "program_id": "acb890cc-4487-521b-b535-335d0fbf0f44",
    "round_label": "Stage 2",
    "deadline_at": "2027-01-06T23:59:00+00:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.london.edu/masters-degrees/masters-in-management/apply",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "c6e57f0e-f5aa-58bb-83b0-6e8a95b9cb46",
    "program_id": "acb890cc-4487-521b-b535-335d0fbf0f44",
    "round_label": "Stage 3 (Scholarship Cut-off)",
    "deadline_at": "2027-03-08T23:59:00+00:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.london.edu/masters-degrees/masters-in-management/apply",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "781998f1-e419-5bfc-987c-3d7ef7ef858c",
    "program_id": "acb890cc-4487-521b-b535-335d0fbf0f44",
    "round_label": "Stage 4",
    "deadline_at": "2027-05-04T23:59:00+01:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.london.edu/masters-degrees/masters-in-management/apply",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "1103aa01-d387-5a30-a05d-04df61640c04",
    "program_id": "b482634f-fb8c-5a80-b8bd-3baa7f9868cf",
    "round_label": "Stage 2",
    "deadline_at": "2027-01-06T23:59:00+00:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.london.edu/masters-degrees/masters-in-financial-analysis/apply",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "eb0bae22-bc4e-5e1c-9cf1-e2535288f104",
    "program_id": "b482634f-fb8c-5a80-b8bd-3baa7f9868cf",
    "round_label": "Stage 3",
    "deadline_at": "2027-03-08T23:59:00+00:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.london.edu/masters-degrees/masters-in-financial-analysis/apply",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "f5c95db7-6184-56f4-bd4f-a357ad68d1ce",
    "program_id": "b482634f-fb8c-5a80-b8bd-3baa7f9868cf",
    "round_label": "Stage 4",
    "deadline_at": "2027-05-04T23:59:00+01:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.london.edu/masters-degrees/masters-in-financial-analysis/apply",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "94c88799-4eea-52d4-8b69-0a37dc5c5852",
    "program_id": "2c05af50-aa03-59d0-81ea-5b2eb8032e28",
    "round_label": "Stage 2",
    "deadline_at": "2027-01-06T23:59:00+00:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.london.edu/masters-degrees/masters-in-analytics-and-management/apply",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "53433dce-5d5b-5e27-8142-4a3a52eefa2e",
    "program_id": "2c05af50-aa03-59d0-81ea-5b2eb8032e28",
    "round_label": "Stage 3",
    "deadline_at": "2027-03-08T23:59:00+00:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.london.edu/masters-degrees/masters-in-analytics-and-management/apply",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "d1beeddb-71dc-5f35-a6b2-012a01ae10f8",
    "program_id": "2c05af50-aa03-59d0-81ea-5b2eb8032e28",
    "round_label": "Stage 4",
    "deadline_at": "2027-05-04T23:59:00+01:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.london.edu/masters-degrees/masters-in-analytics-and-management/apply",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "8e96c39e-df42-5881-bbf1-585802af3f32",
    "program_id": "293a2b34-ea38-5fa4-99b0-4befb7268805",
    "round_label": "Round 1",
    "deadline_at": "2026-09-29T23:59:00+01:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.imperial.ac.uk/business-school/masters/management/admissions/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "bd5f4cb4-2ba6-5249-a6cf-045d90f334db",
    "program_id": "293a2b34-ea38-5fa4-99b0-4befb7268805",
    "round_label": "Round 2",
    "deadline_at": "2027-01-06T23:59:00+00:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.imperial.ac.uk/business-school/masters/management/admissions/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "b6972259-f033-5fb9-bf99-450cb37675aa",
    "program_id": "293a2b34-ea38-5fa4-99b0-4befb7268805",
    "round_label": "Round 3",
    "deadline_at": "2027-03-10T23:59:00+00:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.imperial.ac.uk/business-school/masters/management/admissions/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "c31e9300-53c3-5fc3-802b-c4267e918236",
    "program_id": "293a2b34-ea38-5fa4-99b0-4befb7268805",
    "round_label": "Round 4",
    "deadline_at": "2027-04-28T23:59:00+01:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.imperial.ac.uk/business-school/masters/management/admissions/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "ea8bc600-9170-529d-80df-f3442973fbcc",
    "program_id": "a89533c7-c630-5777-8f4e-515ca06c8b3f",
    "round_label": "Round 2",
    "deadline_at": "2027-01-06T23:59:00+00:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.imperial.ac.uk/business-school/masters/finance/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "17786481-5db4-5403-80e3-67b8287323d5",
    "program_id": "a89533c7-c630-5777-8f4e-515ca06c8b3f",
    "round_label": "Round 3",
    "deadline_at": "2027-03-10T23:59:00+00:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.imperial.ac.uk/business-school/masters/finance/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "53f285bb-8cad-5813-a8df-4ba999a972bf",
    "program_id": "a89533c7-c630-5777-8f4e-515ca06c8b3f",
    "round_label": "Round 4",
    "deadline_at": "2027-04-28T23:59:00+01:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.imperial.ac.uk/business-school/masters/finance/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "b5fcf5e7-3c70-55b9-a0c1-f8ad126939cf",
    "program_id": "c3eecba1-2e07-5475-85fc-100f901a144e",
    "round_label": "Round 2",
    "deadline_at": "2027-01-06T23:59:00+00:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.imperial.ac.uk/business-school/masters/business-analytics/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "6f14bdc5-2733-5ae5-99a4-76e6afb67761",
    "program_id": "c3eecba1-2e07-5475-85fc-100f901a144e",
    "round_label": "Round 3",
    "deadline_at": "2027-03-10T23:59:00+00:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.imperial.ac.uk/business-school/masters/business-analytics/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "df68eaa2-d6a7-5c6a-bfda-961e040777b6",
    "program_id": "c3eecba1-2e07-5475-85fc-100f901a144e",
    "round_label": "Round 4",
    "deadline_at": "2027-04-28T23:59:00+01:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.imperial.ac.uk/business-school/masters/business-analytics/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "83542698-697e-5543-a74a-cf71a8a8580c",
    "program_id": "2afabf69-061c-50da-a583-eea9d3437133",
    "round_label": "Round 2",
    "deadline_at": "2027-01-06T23:59:00+00:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.imperial.ac.uk/business-school/masters/strategic-marketing/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "6796bb79-d628-5649-a300-754c6fc56c89",
    "program_id": "2afabf69-061c-50da-a583-eea9d3437133",
    "round_label": "Round 3",
    "deadline_at": "2027-03-10T23:59:00+00:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.imperial.ac.uk/business-school/masters/strategic-marketing/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "344f0f75-655c-50aa-a1ca-5d981b0e1c2a",
    "program_id": "2afabf69-061c-50da-a583-eea9d3437133",
    "round_label": "Round 4",
    "deadline_at": "2027-04-28T23:59:00+01:00",
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.imperial.ac.uk/business-school/masters/strategic-marketing/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "03bc2497-3210-5566-9c95-cd9d5edfaf74",
    "program_id": "490f3e92-1cd0-537b-8bdf-ede4c1a777f1",
    "round_label": "Round 2",
    "deadline_at": "2027-01-26T15:00:00+01:00",
    "timezone": "Europe/Rome",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.unibocconi.it/en/applying-bocconi/master-science-and-ma-programs/application-and-admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "4ff2fa22-43c4-5da9-98cf-68053dd41f30",
    "program_id": "490f3e92-1cd0-537b-8bdf-ede4c1a777f1",
    "round_label": "Round 3",
    "deadline_at": "2027-03-11T15:00:00+01:00",
    "timezone": "Europe/Rome",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.unibocconi.it/en/applying-bocconi/master-science-and-ma-programs/application-and-admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "9194d274-7b8d-508f-83cc-44f3e21c7888",
    "program_id": "490f3e92-1cd0-537b-8bdf-ede4c1a777f1",
    "round_label": "Round 4",
    "deadline_at": "2027-04-29T15:00:00+02:00",
    "timezone": "Europe/Rome",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.unibocconi.it/en/applying-bocconi/master-science-and-ma-programs/application-and-admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "44247236-6df4-5bdc-b7cb-1dfb69e61ca1",
    "program_id": "846eb7dc-9f26-5bbd-ac5d-64048d7d43e5",
    "round_label": "Round 2",
    "deadline_at": "2027-01-26T15:00:00+01:00",
    "timezone": "Europe/Rome",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.unibocconi.it/en/applying-bocconi/master-science-and-ma-programs/application-and-admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "c805c71e-a616-5027-849c-3ff1f322268e",
    "program_id": "846eb7dc-9f26-5bbd-ac5d-64048d7d43e5",
    "round_label": "Round 3",
    "deadline_at": "2027-03-11T15:00:00+01:00",
    "timezone": "Europe/Rome",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.unibocconi.it/en/applying-bocconi/master-science-and-ma-programs/application-and-admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "ac458338-0059-566d-91b1-8d9ad6cf11f5",
    "program_id": "846eb7dc-9f26-5bbd-ac5d-64048d7d43e5",
    "round_label": "Round 4",
    "deadline_at": "2027-04-29T15:00:00+02:00",
    "timezone": "Europe/Rome",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.unibocconi.it/en/applying-bocconi/master-science-and-ma-programs/application-and-admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "200d5bd8-6c42-5c6f-9cca-84c89e44e273",
    "program_id": "3588b19f-c1ab-5dc4-b348-66dcc0bdf18d",
    "round_label": "Round 2",
    "deadline_at": "2027-01-26T15:00:00+01:00",
    "timezone": "Europe/Rome",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.unibocconi.it/en/applying-bocconi/master-science-and-ma-programs/application-and-admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "ea3a5b93-8b45-58d5-87ab-2a4533bdf81f",
    "program_id": "3588b19f-c1ab-5dc4-b348-66dcc0bdf18d",
    "round_label": "Round 3",
    "deadline_at": "2027-03-11T15:00:00+01:00",
    "timezone": "Europe/Rome",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.unibocconi.it/en/applying-bocconi/master-science-and-ma-programs/application-and-admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "a86c0d3a-0e46-58af-bf78-4c919e70811a",
    "program_id": "3588b19f-c1ab-5dc4-b348-66dcc0bdf18d",
    "round_label": "Round 4",
    "deadline_at": "2027-04-29T15:00:00+02:00",
    "timezone": "Europe/Rome",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.unibocconi.it/en/applying-bocconi/master-science-and-ma-programs/application-and-admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "25f76a9f-fd70-58b9-89b6-7836f8d77188",
    "program_id": "bd97395a-c46b-5ff2-aa67-c35f469a236c",
    "round_label": "Round 2",
    "deadline_at": "2027-01-26T15:00:00+01:00",
    "timezone": "Europe/Rome",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.unibocconi.it/en/applying-bocconi/master-science-and-ma-programs/application-and-admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "2ba357d2-8899-5bcf-b723-755739d907e5",
    "program_id": "bd97395a-c46b-5ff2-aa67-c35f469a236c",
    "round_label": "Round 3",
    "deadline_at": "2027-03-11T15:00:00+01:00",
    "timezone": "Europe/Rome",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.unibocconi.it/en/applying-bocconi/master-science-and-ma-programs/application-and-admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "f3273a30-d53c-5648-a5ad-7cbdd091daaf",
    "program_id": "bd97395a-c46b-5ff2-aa67-c35f469a236c",
    "round_label": "Round 4",
    "deadline_at": "2027-04-29T15:00:00+02:00",
    "timezone": "Europe/Rome",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.unibocconi.it/en/applying-bocconi/master-science-and-ma-programs/application-and-admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "97701441-a294-5721-8beb-4bb2a1616600",
    "program_id": "d92f5ea4-aef5-5e94-b889-e6db1258bcca",
    "round_label": "Early-Bird / Priority (Cap 300)",
    "deadline_at": "2027-01-12T23:59:00+01:00",
    "timezone": "Europe/Amsterdam",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://www.rsm.nl/education/deadlines/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "2c495759-67da-570c-a374-cf056da81afb",
    "program_id": "d92f5ea4-aef5-5e94-b889-e6db1258bcca",
    "round_label": "Final Deadline (or earlier if full)",
    "deadline_at": "2027-05-15T23:59:00+02:00",
    "timezone": "Europe/Amsterdam",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://www.rsm.nl/education/deadlines/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "5e519606-efcb-5dda-b617-fbfb724de49c",
    "program_id": "c41ce7eb-4cc0-52bd-87ba-90970fe3b1dd",
    "round_label": "Sep 2027 Intake (Capacity Reached)",
    "deadline_at": "2026-10-31T23:59:00+01:00",
    "timezone": "Europe/Amsterdam",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.rsm.nl/education/deadlines/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "4d80bef6-5737-5cff-8368-857c8f2de5be",
    "program_id": "5316801b-12dd-5864-ba8a-16db02cd38d6",
    "round_label": "Sep 2027 Intake (Capacity Reached)",
    "deadline_at": "2026-10-31T23:59:00+01:00",
    "timezone": "Europe/Amsterdam",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.rsm.nl/education/deadlines/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "cbd920db-6237-5d04-a55d-5e8f04e328b8",
    "program_id": "218c631a-6915-5b07-b923-17b38200d3db",
    "round_label": "Final Deadline (or earlier if full)",
    "deadline_at": "2027-05-15T23:59:00+02:00",
    "timezone": "Europe/Amsterdam",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://www.rsm.nl/education/deadlines/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "41d8f990-70ce-55d8-acbd-b246c4f6a9a9",
    "program_id": "684e83e5-753c-546d-9092-d655ec14405d",
    "round_label": "Round 1",
    "deadline_at": "2026-11-25T17:00:00+00:00",
    "timezone": "Europe/Lisbon",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.novasbe.unl.pt/en/programs/apply/masters/admission",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "12f4a126-d962-5dcb-a64b-e51714cff196",
    "program_id": "684e83e5-753c-546d-9092-d655ec14405d",
    "round_label": "Round 2",
    "deadline_at": "2027-01-06T17:00:00+00:00",
    "timezone": "Europe/Lisbon",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.novasbe.unl.pt/en/programs/apply/masters/admission",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "02768456-ca06-5c7f-a982-b938deaf2222",
    "program_id": "684e83e5-753c-546d-9092-d655ec14405d",
    "round_label": "Round 3",
    "deadline_at": "2027-02-12T17:00:00+00:00",
    "timezone": "Europe/Lisbon",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.novasbe.unl.pt/en/programs/apply/masters/admission",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "b89a51b4-436f-525e-a5fe-d80b886d1f1b",
    "program_id": "684e83e5-753c-546d-9092-d655ec14405d",
    "round_label": "Round 4",
    "deadline_at": "2027-03-22T17:00:00+00:00",
    "timezone": "Europe/Lisbon",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.novasbe.unl.pt/en/programs/apply/masters/admission",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "a1f0c4cb-e2c7-53bf-8f07-8f76de378e57",
    "program_id": "684e83e5-753c-546d-9092-d655ec14405d",
    "round_label": "Round 5 (Final)",
    "deadline_at": "2027-04-30T17:00:00+01:00",
    "timezone": "Europe/Lisbon",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.novasbe.unl.pt/en/programs/apply/masters/admission",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "5349c2f1-2e95-589f-9ace-27969b87794b",
    "program_id": "ba4a46f7-e419-5db5-9f4d-f4a2758137c0",
    "round_label": "Round 2",
    "deadline_at": "2027-01-06T17:00:00+00:00",
    "timezone": "Europe/Lisbon",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.novasbe.unl.pt/en/programs/apply/masters/admission",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "442d0528-5dac-5530-8c6a-f24e39ee4b15",
    "program_id": "ba4a46f7-e419-5db5-9f4d-f4a2758137c0",
    "round_label": "Round 3",
    "deadline_at": "2027-02-12T17:00:00+00:00",
    "timezone": "Europe/Lisbon",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.novasbe.unl.pt/en/programs/apply/masters/admission",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "d5f40adc-68d8-5d8e-98c6-dc7bf7ff3149",
    "program_id": "ba4a46f7-e419-5db5-9f4d-f4a2758137c0",
    "round_label": "Round 4",
    "deadline_at": "2027-03-22T17:00:00+00:00",
    "timezone": "Europe/Lisbon",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.novasbe.unl.pt/en/programs/apply/masters/admission",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "ab2693c1-a2b4-5187-b73a-c08a5c15aeda",
    "program_id": "ba4a46f7-e419-5db5-9f4d-f4a2758137c0",
    "round_label": "Round 5 (Final)",
    "deadline_at": "2027-04-30T17:00:00+01:00",
    "timezone": "Europe/Lisbon",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.novasbe.unl.pt/en/programs/apply/masters/admission",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "d6d25236-fa91-5126-8d4c-6a01ce2774b4",
    "program_id": "fc7c9961-f8f3-506b-8212-b4db1d931eba",
    "round_label": "Round 2",
    "deadline_at": "2027-01-06T17:00:00+00:00",
    "timezone": "Europe/Lisbon",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.novasbe.unl.pt/en/programs/apply/masters/admission",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "2852398a-cd97-5c49-a005-2ab1a72256bb",
    "program_id": "fc7c9961-f8f3-506b-8212-b4db1d931eba",
    "round_label": "Round 3",
    "deadline_at": "2027-02-12T17:00:00+00:00",
    "timezone": "Europe/Lisbon",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.novasbe.unl.pt/en/programs/apply/masters/admission",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "d800a0ae-a654-5148-bbed-2f1b581112d7",
    "program_id": "fc7c9961-f8f3-506b-8212-b4db1d931eba",
    "round_label": "Round 4",
    "deadline_at": "2027-03-22T17:00:00+00:00",
    "timezone": "Europe/Lisbon",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.novasbe.unl.pt/en/programs/apply/masters/admission",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "5e874dfe-dd39-529c-92fa-2cc7dadffdcd",
    "program_id": "fc7c9961-f8f3-506b-8212-b4db1d931eba",
    "round_label": "Round 5 (Final)",
    "deadline_at": "2027-04-30T17:00:00+01:00",
    "timezone": "Europe/Lisbon",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.novasbe.unl.pt/en/programs/apply/masters/admission",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "c4e06de0-5df1-5732-b8cf-12a2674dc1b9",
    "program_id": "0865230a-9a0e-513a-8ea0-8422dc3bdfb7",
    "round_label": "Rolling Admissions (Recommended Non-EU Cutoff)",
    "deadline_at": "2027-06-30T23:59:00+02:00",
    "timezone": "Europe/Madrid",
    "is_rolling": true,
    "confidence": "tracker",
    "source_url": "https://www.ie.edu/business-school/programs/masters/master-in-management/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "d6f0957b-15e0-5c5a-abeb-ab511fe15295",
    "program_id": "c0fce525-72a9-52d0-b615-b5ab6b250377",
    "round_label": "Rolling Admissions (Sep 2027)",
    "deadline_at": null,
    "timezone": "Europe/Madrid",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://www.ie.edu/business-school/programs/masters/master-in-finance/admissions-fees/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "34dd3497-6343-5b52-8699-52257714fd06",
    "program_id": "7e8f83e1-b4ba-562f-9f4e-23429a465327",
    "round_label": "Rolling Admissions (Sep 2027)",
    "deadline_at": null,
    "timezone": "Europe/Madrid",
    "is_rolling": true,
    "confidence": "tracker",
    "source_url": "https://www.ie.edu/school-science-technology/programs/master-business-analytics-data-science/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "89f0f7b3-678d-5f88-b0a2-3add3e998cf8",
    "program_id": "ad8298e3-b681-5bef-b88d-f68e0c92de3c",
    "round_label": "Rolling / Multiple Rounds (Verify Exact Cutoff)",
    "deadline_at": null,
    "timezone": "Europe/Madrid",
    "is_rolling": true,
    "confidence": "unverified",
    "source_url": "https://www.iese.edu/master-in-management/admissions-fees/",
    "last_verified_at": null
  },
  {
    "id": "489254dc-2d7c-5658-91c2-7c2f3fb75e0c",
    "program_id": "c2d1bc29-a7bd-5682-ae67-bd3350e6fa8d",
    "round_label": "2027 YTP Application Window (Verify)",
    "deadline_at": null,
    "timezone": "Europe/Madrid",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://mba.iese.edu/admissions/young-talent-path/",
    "last_verified_at": null
  },
  {
    "id": "276b2059-f278-5c48-9b0e-adc5fca2d6b4",
    "program_id": "a66fe773-118b-5840-9116-11073a157ef9",
    "round_label": "Deferred Admissions Round",
    "deadline_at": "2027-04-21T23:59:00-04:00",
    "timezone": "America/New_York",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://mba.wharton.upenn.edu/application-timeline-deadlines/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "63c979cf-4907-5023-bd0b-b4cd27bd07fd",
    "program_id": "bd4c8d89-9572-5dbc-8f90-d5f1ac9b0bb6",
    "round_label": "Round 1",
    "deadline_at": "2026-09-08T17:00:00-04:00",
    "timezone": "America/New_York",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://mba.wharton.upenn.edu/application-timeline-deadlines/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "9358e2a6-473c-5572-87c6-a2fec1bf4627",
    "program_id": "bd4c8d89-9572-5dbc-8f90-d5f1ac9b0bb6",
    "round_label": "Round 2",
    "deadline_at": "2027-01-05T17:00:00-05:00",
    "timezone": "America/New_York",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://mba.wharton.upenn.edu/application-timeline-deadlines/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "f3abae00-98a0-576a-925e-8637e714fc97",
    "program_id": "bd4c8d89-9572-5dbc-8f90-d5f1ac9b0bb6",
    "round_label": "Round 3",
    "deadline_at": "2027-03-31T17:00:00-04:00",
    "timezone": "America/New_York",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://mba.wharton.upenn.edu/application-timeline-deadlines/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "98f605a9-dd2f-5d1c-93d4-e6b5731ee2de",
    "program_id": "2f3726ae-1910-5366-adc7-7599f072906b",
    "round_label": "Round 1 (Study Award)",
    "deadline_at": "2026-11-15T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://mim.nus.edu.sg/admissions/application-process/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "cdee6253-9418-5e1c-8b43-09aef4f78760",
    "program_id": "2f3726ae-1910-5366-adc7-7599f072906b",
    "round_label": "Round 2",
    "deadline_at": "2027-02-15T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://mim.nus.edu.sg/admissions/application-process/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "78932823-2a7b-5268-9a35-c1252dbf3a25",
    "program_id": "2f3726ae-1910-5366-adc7-7599f072906b",
    "round_label": "Round 3 (Final)",
    "deadline_at": "2027-06-30T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://mim.nus.edu.sg/admissions/application-process/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "7239fefb-c766-5526-8f24-92e6fb4686f7",
    "program_id": "74ec86cb-d2b6-5b93-8304-22b4a1611b9c",
    "round_label": "Round 1 (Study Award)",
    "deadline_at": "2026-11-15T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://mscfin.nus.edu.sg/admissions/application-process/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "e4ea9c7f-d6eb-5401-a583-150cd6b9c0c1",
    "program_id": "74ec86cb-d2b6-5b93-8304-22b4a1611b9c",
    "round_label": "Round 2 (Final)",
    "deadline_at": "2027-02-15T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://mscfin.nus.edu.sg/admissions/application-process/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "f6b19c06-d0cf-529a-b7a3-a91b1cfe7f3d",
    "program_id": "a1d4e443-2d6e-5b8f-bd8e-cdf88f058e1d",
    "round_label": "Scholarship Deadline",
    "deadline_at": "2026-12-15T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://msba.nus.edu.sg/programme/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "97a5cd40-928f-5ee6-893d-1a0b5acbe604",
    "program_id": "a1d4e443-2d6e-5b8f-bd8e-cdf88f058e1d",
    "round_label": "Final Deadline",
    "deadline_at": "2027-01-31T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://msba.nus.edu.sg/programme/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "57f0ea71-d17f-562d-a439-054c651efad3",
    "program_id": "10e25d95-22b6-55bf-888d-69683183ba06",
    "round_label": "Round 1 (Study Award & CEMS)",
    "deadline_at": "2026-11-15T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://mscmarketing.nus.edu.sg/admissions/application-process/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "56b82714-23d1-5f66-9b20-33d0e2c260ca",
    "program_id": "10e25d95-22b6-55bf-888d-69683183ba06",
    "round_label": "Round 2 (Final)",
    "deadline_at": "2027-02-15T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://mscmarketing.nus.edu.sg/admissions/application-process/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "f9987817-3d22-5064-b4d3-7c43c00d3f31",
    "program_id": "184afa06-8a51-55b9-8300-1e0fd51e5c0c",
    "round_label": "Round 1",
    "deadline_at": "2026-11-01T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://www.ntu.edu.sg/admissions/graduate/programme/master-in-management",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "e58050c6-6584-5d33-a709-86518eb26b70",
    "program_id": "184afa06-8a51-55b9-8300-1e0fd51e5c0c",
    "round_label": "Round 2",
    "deadline_at": "2027-01-31T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://www.ntu.edu.sg/admissions/graduate/programme/master-in-management",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "d57a7425-1c73-5e06-a2a9-e9dfd1556951",
    "program_id": "184afa06-8a51-55b9-8300-1e0fd51e5c0c",
    "round_label": "Round 3",
    "deadline_at": "2027-03-31T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://www.ntu.edu.sg/admissions/graduate/programme/master-in-management",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "f832c245-b8d0-5d25-9953-41535254cf70",
    "program_id": "2bb59e46-e546-5780-a6b4-c77eb0055c40",
    "round_label": "Round 1",
    "deadline_at": "2026-11-30T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://www.ntu.edu.sg/admissions/graduate/programme/master-of-science-in-finance",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "5375dc71-04a3-5a39-bfe6-0c753424e7df",
    "program_id": "2bb59e46-e546-5780-a6b4-c77eb0055c40",
    "round_label": "Round 2",
    "deadline_at": "2027-01-31T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://www.ntu.edu.sg/admissions/graduate/programme/master-of-science-in-finance",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "f5ca9bee-4a0f-5127-86e3-cdf6a67fdf00",
    "program_id": "2bb59e46-e546-5780-a6b4-c77eb0055c40",
    "round_label": "Round 3",
    "deadline_at": "2027-03-31T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://www.ntu.edu.sg/admissions/graduate/programme/master-of-science-in-finance",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "2853b803-e114-5ed9-825e-70d6f4c90a9b",
    "program_id": "b94a221d-bd57-5ec0-9e2d-cdf41fdaee03",
    "round_label": "Round 1",
    "deadline_at": "2026-11-30T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://www.ntu.edu.sg/admissions/graduate/programme/master-of-science-in-business-analytics",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "499b1d34-2d6b-5cf4-9bb1-177caad9e524",
    "program_id": "b94a221d-bd57-5ec0-9e2d-cdf41fdaee03",
    "round_label": "Round 2",
    "deadline_at": "2027-01-31T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://www.ntu.edu.sg/admissions/graduate/programme/master-of-science-in-business-analytics",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "71634255-380f-5352-89b3-ad0cdc1f8f24",
    "program_id": "b94a221d-bd57-5ec0-9e2d-cdf41fdaee03",
    "round_label": "Round 3",
    "deadline_at": "2027-03-31T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://www.ntu.edu.sg/admissions/graduate/programme/master-of-science-in-business-analytics",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "c632a2e8-4ed8-5876-97ef-5a051593c5a1",
    "program_id": "f05134c4-f915-501a-8184-96b275cee415",
    "round_label": "Round 1",
    "deadline_at": "2026-11-30T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://www.ntu.edu.sg/business/admissions/graduate-studies/msc-marketing-science/admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "5abb215c-5c6c-59a3-9225-83e9f8bfbade",
    "program_id": "f05134c4-f915-501a-8184-96b275cee415",
    "round_label": "Round 2",
    "deadline_at": "2027-01-31T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://www.ntu.edu.sg/business/admissions/graduate-studies/msc-marketing-science/admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "ae20a6b7-59e5-523e-9277-426055735350",
    "program_id": "f05134c4-f915-501a-8184-96b275cee415",
    "round_label": "Round 3",
    "deadline_at": "2027-03-31T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://www.ntu.edu.sg/business/admissions/graduate-studies/msc-marketing-science/admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "fdfa5297-925b-5b4f-9e34-0690f469ee0e",
    "program_id": "1c9f78e1-886e-59ad-bd64-e3c3805d54d4",
    "round_label": "Aug 2027 Intake (Rolling)",
    "deadline_at": "2027-05-31T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://masters.smu.edu.sg/programme/msc-in-management",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "35a3414e-d588-52e7-a8ae-68f84e393a66",
    "program_id": "1c9f78e1-886e-59ad-bd64-e3c3805d54d4",
    "round_label": "Jan 2028 Intake (Rolling)",
    "deadline_at": "2027-10-31T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://masters.smu.edu.sg/programme/msc-in-management",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "30bf0aae-d425-5201-8d4a-45bf54afd642",
    "program_id": "d55d996c-7ee9-5ee8-90bf-3e9e883cc715",
    "round_label": "Aug 2027 Intake (Rolling)",
    "deadline_at": "2027-05-31T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://masters.smu.edu.sg/programme/msc-in-applied-finance",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "a0cd3845-48cb-5948-a4f0-3577e45086e5",
    "program_id": "a7e9bef0-7a6e-58dc-a7cf-278136e39a93",
    "round_label": "Aug 2027 Intake (Rolling)",
    "deadline_at": "2027-05-31T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://business.smu.edu.sg/master-quantitative-finance",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "7f61446c-073d-5681-8925-efdfb93d513c",
    "program_id": "a07b4925-5df5-54f1-91e6-f7e279b3bb3e",
    "round_label": "Aug 2027 Intake (Rolling)",
    "deadline_at": "2027-05-31T23:59:00+08:00",
    "timezone": "Asia/Singapore",
    "is_rolling": true,
    "confidence": "verified",
    "source_url": "https://masters.smu.edu.sg/programme/master-of-it-in-business",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "fa56dcb6-23c2-5ea1-b771-69624593418c",
    "program_id": "96742fe5-b2be-5029-b6a3-c7dad737033b",
    "round_label": "Start Year (Mar 2027)",
    "deadline_at": "2026-11-30T23:59:00+11:00",
    "timezone": "Australia/Melbourne",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://study.unimelb.edu.au/find/courses/graduate/master-of-management/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "0b669ebd-529a-5206-ad50-a9068101244c",
    "program_id": "96742fe5-b2be-5029-b6a3-c7dad737033b",
    "round_label": "Mid-Year (Jul 2027)",
    "deadline_at": "2027-05-31T23:59:00+10:00",
    "timezone": "Australia/Melbourne",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://study.unimelb.edu.au/find/courses/graduate/master-of-management/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "afc09df4-89ef-52ba-b47f-943b9849198a",
    "program_id": "583a1949-52d7-5920-a523-c62c2a92f2a2",
    "round_label": "Mid-Year (Jul 2027)",
    "deadline_at": "2027-05-31T23:59:00+10:00",
    "timezone": "Australia/Melbourne",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://study.unimelb.edu.au/find/courses/graduate/master-of-management-finance/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "003a5976-1c8b-5586-b0dc-35c223b41d8a",
    "program_id": "4638776a-911b-59bd-b24c-c2a7332c0fe5",
    "round_label": "Mid-Year (Jul 2027)",
    "deadline_at": "2027-05-31T23:59:00+10:00",
    "timezone": "Australia/Melbourne",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://study.unimelb.edu.au/find/courses/graduate/master-of-management-marketing/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "30457024-c023-515a-a2bc-876bf947b84a",
    "program_id": "64b178a3-15a3-5a3a-836b-6635586f9f47",
    "round_label": "Round 5 (Final Standard)",
    "deadline_at": "2026-12-07T23:59:00+11:00",
    "timezone": "Australia/Melbourne",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://mbs.edu/degree-programs/master-of-business-analytics",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "83ec5b5d-c5c3-548c-9432-0ae8232f60cc",
    "program_id": "fdcfac13-0514-5f85-91a7-0a8a95bd2878",
    "round_label": "Rolling International Trimesters (Verify Visa Cutoff)",
    "deadline_at": null,
    "timezone": "Australia/Sydney",
    "is_rolling": true,
    "confidence": "unverified",
    "source_url": "https://coursefinder.uow.edu.au/",
    "last_verified_at": null
  },
  {
    "id": "1b24fdef-9158-5308-b480-eaa06555c55c",
    "program_id": "50e54cb3-2bbc-52a7-9f28-ab937de761fd",
    "round_label": "Rolling International Trimesters",
    "deadline_at": null,
    "timezone": "Australia/Sydney",
    "is_rolling": true,
    "confidence": "unverified",
    "source_url": "https://coursefinder.uow.edu.au/",
    "last_verified_at": null
  },
  {
    "id": "35c47f66-c99f-56e0-8a10-a78813cd0294",
    "program_id": "4b00432d-d774-5b08-a43c-2e4d7b01ccda",
    "round_label": "Rolling International Trimesters",
    "deadline_at": null,
    "timezone": "Australia/Sydney",
    "is_rolling": true,
    "confidence": "unverified",
    "source_url": "https://coursefinder.uow.edu.au/",
    "last_verified_at": null
  },
  {
    "id": "72622619-db06-5fa2-9aa0-28075d808463",
    "program_id": "faa8c8bf-d670-5809-bcbd-8f7c3b099385",
    "round_label": "Rolling Intakes (Jan / Apr / Sep 2027)",
    "deadline_at": null,
    "timezone": "Asia/Dubai",
    "is_rolling": true,
    "confidence": "unverified",
    "source_url": "https://www.uowdubai.ac.ae/degrees/masters",
    "last_verified_at": null
  },
  {
    "id": "54243cc1-fe71-5c06-b3eb-c9463fa4ce8e",
    "program_id": "55e00698-aa02-5637-be7d-096bdcc3de1f",
    "round_label": "Rolling Intakes (Jan / Apr / Sep 2027)",
    "deadline_at": null,
    "timezone": "Asia/Dubai",
    "is_rolling": true,
    "confidence": "unverified",
    "source_url": "https://www.uowdubai.ac.ae/degrees/masters/master-applied-finance",
    "last_verified_at": null
  },
  {
    "id": "e901abcc-5d11-510a-beb3-1e10345b7c72",
    "program_id": "77aab760-3688-5a15-bcd0-e3d3571967cc",
    "round_label": "Round 1",
    "deadline_at": "2026-12-20T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.isb.edu/programmes/post-graduate-programmes/pgp-yl/application-deadlines",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "26f8121c-de36-5362-a0fc-1ccd6313f708",
    "program_id": "77aab760-3688-5a15-bcd0-e3d3571967cc",
    "round_label": "Round 2",
    "deadline_at": "2027-02-15T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.isb.edu/programmes/post-graduate-programmes/pgp-yl/application-deadlines",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "550ac2ce-e538-58d2-9094-07f72c561ad9",
    "program_id": "f685f175-2948-5b4d-8074-1962f41f93ff",
    "round_label": "CAT 2026 Registration (Domestic)",
    "deadline_at": "2026-09-22T17:00:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://iimcat.ac.in/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "e0461821-8cea-5c5e-b535-ef5d39e44b80",
    "program_id": "f685f175-2948-5b4d-8074-1962f41f93ff",
    "round_label": "Overseas / GMAT Supernumerary Quota",
    "deadline_at": "2026-12-31T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.iima.ac.in/academics/mba/admissions",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "14a52b18-d366-54a3-b247-6e9ee3f97ed4",
    "program_id": "f3a0f0c4-eb9e-516d-985b-40c071bcbf42",
    "round_label": "CAT 2026 Registration (Domestic)",
    "deadline_at": "2026-09-22T17:00:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://iimcat.ac.in/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "b675e816-89de-55f9-85e9-7b80aed8491a",
    "program_id": "7b78bd92-6089-571f-ad40-d0e57e64d4bd",
    "round_label": "CAT 2026 Registration (Domestic)",
    "deadline_at": "2026-09-22T17:00:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://iimcat.ac.in/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "f1db7b82-d154-5a21-a669-9113d26c9b42",
    "program_id": "6509cb9b-74a5-5052-ad96-788de9d12a2a",
    "round_label": "CAT 2026 Registration (Domestic)",
    "deadline_at": "2026-09-22T17:00:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://iimcat.ac.in/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "de6229bd-d56b-5943-b3ca-0addcac06a62",
    "program_id": "81d9df88-eaa7-5a0a-8de1-f6499040266e",
    "round_label": "CAT 2026 Registration (Domestic)",
    "deadline_at": "2026-09-22T17:00:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://iimcat.ac.in/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "ef9729b3-6c1d-546b-ab53-61a25727ba36",
    "program_id": "daf9a5f1-dda1-5241-a9a3-547d7a23ff6b",
    "round_label": "CAT 2026 Registration",
    "deadline_at": "2026-09-22T17:00:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://iimcat.ac.in/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "0322d9b5-323e-58df-ab55-aea1ab0999af",
    "program_id": "daf9a5f1-dda1-5241-a9a3-547d7a23ff6b",
    "round_label": "Stage 1 Pre-Interview Registration (Post-CAT)",
    "deadline_at": null,
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://iimk.ac.in/academic-programmes/pgp/admission",
    "last_verified_at": null
  },
  {
    "id": "5d0e2f77-8b6d-546e-b23e-b4fee59724c0",
    "program_id": "f0f16de7-0f67-525c-9cd0-21abf10d7dec",
    "round_label": "CAT 2026 Registration",
    "deadline_at": "2026-09-22T17:00:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://iimcat.ac.in/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "abfd9e32-7917-5d49-96b5-b5af02f53925",
    "program_id": "f0f16de7-0f67-525c-9cd0-21abf10d7dec",
    "round_label": "Stage 1 Online Registration (CAT/GMAT/GRE)",
    "deadline_at": null,
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://iimk.ac.in/academic-programmes/Post-Graduate-Programme-in-Finance",
    "last_verified_at": null
  },
  {
    "id": "7f13c501-1247-5776-a8e4-7e8bbb50e785",
    "program_id": "b629fe24-17e6-553f-bd8e-74a286fce7d3",
    "round_label": "CAT 2026 Registration (Domestic)",
    "deadline_at": "2026-09-22T17:00:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://iimcat.ac.in/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "8b9ae1be-24a2-5037-8a0e-52acfdd20288",
    "program_id": "ab1706bb-37d4-5e2e-9bb0-604c13b87abe",
    "round_label": "Single Application Window",
    "deadline_at": "2026-11-27T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.spjimr.org/pgdm-admissions/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "59a706f1-3e50-5a12-8fea-cf43e735a2c8",
    "program_id": "8a93f6ea-12a0-5228-b0dd-632f8ce513a1",
    "round_label": "Single Application Window",
    "deadline_at": "2026-11-27T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.spjimr.org/pgdm-admissions/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "6ff8aa0d-0e2a-5237-9193-3535bc0540bb",
    "program_id": "45e688c1-6a8f-5ee8-9fde-281e639a525b",
    "round_label": "XAT 2027 Registration (Extended)",
    "deadline_at": "2026-12-11T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://xatonline.in/registration",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "eef5493e-42db-5c11-a1d6-f3cd2d069bdf",
    "program_id": "4114eb18-1800-527e-bd9b-32b8e6a8d209",
    "round_label": "XAT 2027 Registration (Extended)",
    "deadline_at": "2026-12-11T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://xatonline.in/registration",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "a93ee73b-a52e-55ad-8094-f108760ee53d",
    "program_id": "c7fda6fb-01f5-5cea-8263-37fbbcbb8722",
    "round_label": "Single Application Window",
    "deadline_at": "2026-11-28T17:00:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://mdi.ac.in/admissions/post-graduate-diploma-in-management-pgdm",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "e6c35e91-ebbf-5c1b-84be-e114edd431c8",
    "program_id": "501fe306-c4a0-5754-a707-b72164b3a317",
    "round_label": "Single Application Window",
    "deadline_at": "2026-11-28T17:00:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://mdi.ac.in/admissions/post-graduate-diploma-in-management-pgdm",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "406c8dff-9399-5aac-8bca-5c5dbccf2c45",
    "program_id": "d7738bb8-b510-5f7e-a586-e91ca39029c5",
    "round_label": "Single Application Window",
    "deadline_at": "2026-11-28T17:00:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://admissions.mdi.ac.in/mdi-application-form",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "10052bec-4e28-5027-bb5c-a3141c9212ca",
    "program_id": "744e3e12-c45f-524c-b417-ade396d6ce2c",
    "round_label": "Common Application Deadline",
    "deadline_at": "2026-11-28T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.imt.edu/admissions/pgdm/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "1aa31ea1-1a4a-5f3d-b6aa-b533e17ce947",
    "program_id": "744e3e12-c45f-524c-b417-ade396d6ce2c",
    "round_label": "GMAT Score Submission Deadline",
    "deadline_at": "2027-01-15T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.imt.edu/admissions/pgdm/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "1d208853-431b-58ac-b5be-407840e984f9",
    "program_id": "744e3e12-c45f-524c-b417-ade396d6ce2c",
    "round_label": "Final Phase Reopening (Verify)",
    "deadline_at": null,
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://www.imt.edu/admissions/pgdm/",
    "last_verified_at": null
  },
  {
    "id": "9e39ee67-5f4a-5dc1-b510-3ad69815f6ca",
    "program_id": "e1ca9010-a3f6-54de-bc8b-a4bfc2898718",
    "round_label": "Round 1 Application Deadline",
    "deadline_at": "2026-12-19T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://admission.imi.edu/delhi/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "69524674-b59a-5252-b14c-4824b1050378",
    "program_id": "e1ca9010-a3f6-54de-bc8b-a4bfc2898718",
    "round_label": "Phase 2 (If Announced)",
    "deadline_at": null,
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://www.imi.edu/delhi/pgdm-admission",
    "last_verified_at": null
  },
  {
    "id": "0f8980b6-451b-5037-9acd-1d53d3db574b",
    "program_id": "a103c7f5-7972-53e9-9706-3091a919449f",
    "round_label": "Single Application Window",
    "deadline_at": "2026-12-31T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://apply.manipal.edu/tapmi",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "f7a8d70f-60f4-58a5-bb99-314bac21d1ff",
    "program_id": "4adc271e-a1e7-5152-8991-05f79ce1aa16",
    "round_label": "Single Application Window",
    "deadline_at": "2026-12-31T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://apply.manipal.edu/tapmi",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "2bf15999-03ff-5c58-8e8f-97a7415c2ca0",
    "program_id": "8f09108e-1648-5b6c-bd01-3a066cbee409",
    "round_label": "Single Application Window",
    "deadline_at": "2026-12-31T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://apply.manipal.edu/tapmi",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "7f75d442-43c7-5566-8555-c219e88d7243",
    "program_id": "c8cd1159-e5fe-5ea9-9792-866c9d1471d9",
    "round_label": "Single Application Window",
    "deadline_at": "2026-12-31T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://apply.manipal.edu/tapmi",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "81c5c97a-c17f-559c-a0c7-f06a3d5deef5",
    "program_id": "b6c125c1-4571-5d42-bdd3-c4173c13961e",
    "round_label": "NMAT / NMIMS Registration",
    "deadline_at": "2026-11-20T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://nmat.nmims.edu/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "a1d0701f-e320-5ed7-b760-3efeaaf9ee2d",
    "program_id": "a0aa9fdd-18dd-5da9-84ec-16807a44a83f",
    "round_label": "NMAT / NMIMS Registration",
    "deadline_at": "2026-11-20T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://nmat.nmims.edu/",
    "last_verified_at": "2026-12-13"
  },
  {
    "id": "c050c2c6-8d77-555d-a7de-5b3d8fa8ced9",
    "program_id": "3745d385-dbf9-5f8a-991e-6698326af9bc",
    "round_label": "Round 1",
    "deadline_at": "2026-11-04T23:59:00+01:00",
    "timezone": "Europe/Zurich",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.unisg.ch/en/studying/admission/admission-master/strategy-and-international-management/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "7a9c9d44-4b36-5d1a-80df-83a512475a03",
    "program_id": "3745d385-dbf9-5f8a-991e-6698326af9bc",
    "round_label": "Round 2",
    "deadline_at": "2027-01-31T23:59:00+01:00",
    "timezone": "Europe/Zurich",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.unisg.ch/en/studying/admission/admission-master/strategy-and-international-management/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "a57e9a48-07cf-54d6-9132-5a1feff69b9b",
    "program_id": "3745d385-dbf9-5f8a-991e-6698326af9bc",
    "round_label": "Round 3",
    "deadline_at": "2027-03-31T23:59:00+02:00",
    "timezone": "Europe/Zurich",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.unisg.ch/en/studying/admission/admission-master/strategy-and-international-management/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "7ac80aab-fd13-5e6e-9d1c-90c0a3236115",
    "program_id": "3745d385-dbf9-5f8a-991e-6698326af9bc",
    "round_label": "Round 4",
    "deadline_at": "2027-04-30T23:59:00+02:00",
    "timezone": "Europe/Zurich",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.unisg.ch/en/studying/admission/admission-master/strategy-and-international-management/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "7678165d-93d6-5538-af13-e44e48727f3d",
    "program_id": "b07170c5-8cb1-5dec-a72c-57acc0b50c9f",
    "round_label": "2+2 Round (Class of 2031+)",
    "deadline_at": "2027-04-28T12:00:00-04:00",
    "timezone": "America/New_York",
    "is_rolling": false,
    "confidence": "verified",
    "source_url": "https://www.hbs.edu/mba/admissions/application-process/college-students-2-2/2-2-application-process",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "cb830c90-5d58-5388-ac2d-447a08b7a0c6",
    "program_id": "d2ff85a9-b192-5351-a787-340a1c3a74e7",
    "round_label": "Round 2",
    "deadline_at": "2027-01-06T16:00:00-08:00",
    "timezone": "America/Los_Angeles",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://theartofapplying.com/deferred-mba-programs/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "ae119dc8-aff1-596d-a0d4-32e40e73d01a",
    "program_id": "d2ff85a9-b192-5351-a787-340a1c3a74e7",
    "round_label": "Round 3 (Primary Deferred)",
    "deadline_at": "2027-04-07T16:00:00-07:00",
    "timezone": "America/Los_Angeles",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://theartofapplying.com/deferred-mba-programs/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "1ee890bd-692b-5c73-a01b-8b47cff9b242",
    "program_id": "a7c1b2f8-8a0d-549a-af66-1c67476deff6",
    "round_label": "MBA Early Deadline",
    "deadline_at": "2027-04-13T15:00:00-04:00",
    "timezone": "America/New_York",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://theartofapplying.com/deferred-mba-programs/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "5f2b2aaf-71b5-5f0b-9477-4633ef1b1380",
    "program_id": "b7d005fc-ec57-54d8-9cc3-63932b60806a",
    "round_label": "2027 Intake (Verify)",
    "deadline_at": null,
    "timezone": "America/New_York",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://mitsloan.mit.edu/mfin/admissions",
    "last_verified_at": null
  },
  {
    "id": "e01d95ff-6d9b-54e0-97e2-21fbed583237",
    "program_id": "1f42c58a-e844-59c9-90f8-dcc4cb6a03d6",
    "round_label": "Deferred Enrollment Deadline",
    "deadline_at": "2027-04-15T23:59:00-04:00",
    "timezone": "America/New_York",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://theartofapplying.com/deferred-mba-programs/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "7534783a-f947-5ae0-975b-41e367cbe8f8",
    "program_id": "e842c23c-18ad-5f0f-8fcf-05a4a8183885",
    "round_label": "Future Leaders Deadline",
    "deadline_at": "2027-04-21T17:00:00-05:00",
    "timezone": "America/Chicago",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://theartofapplying.com/deferred-mba-programs/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "d8b037d1-b9bc-5688-b782-3e3fe73d2a5c",
    "program_id": "f989b532-2f9b-5f12-ab2e-d8149f62d457",
    "round_label": "Booth Scholars Round (Verify)",
    "deadline_at": null,
    "timezone": "America/Chicago",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://www.chicagobooth.edu/mba/full-time/admissions/chicago-booth-scholars",
    "last_verified_at": null
  },
  {
    "id": "0b19960a-82b0-530c-a2fc-03d247769c3a",
    "program_id": "667cdb32-e62f-5a04-918e-b81a2941453d",
    "round_label": "2027 Intake Rounds (Verify)",
    "deadline_at": null,
    "timezone": "America/Chicago",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://www.chicagobooth.edu/masters-in-management/admissions",
    "last_verified_at": null
  },
  {
    "id": "0fb69207-58d0-5696-9c57-ca111fb89cb1",
    "program_id": "58dda103-ddeb-536d-a915-6a2be258c371",
    "round_label": "Round 2",
    "deadline_at": "2027-01-06T17:00:00-05:00",
    "timezone": "America/New_York",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://theartofapplying.com/deferred-mba-programs/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "8b1193e1-7094-599d-a944-c0af0b3300c5",
    "program_id": "58dda103-ddeb-536d-a915-6a2be258c371",
    "round_label": "Round 3",
    "deadline_at": "2027-04-07T17:00:00-04:00",
    "timezone": "America/New_York",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://theartofapplying.com/deferred-mba-programs/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "ed41c894-b2cf-5c9a-9e68-0e5915545e73",
    "program_id": "83574426-75c9-5490-8e3c-a3bded720dbe",
    "round_label": "Accelerated Access Deadline",
    "deadline_at": "2027-04-01T23:59:00-07:00",
    "timezone": "America/Los_Angeles",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://theartofapplying.com/deferred-mba-programs/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "ee78c9f3-35f9-5307-9a3d-7d3094405783",
    "program_id": "23487310-a878-58be-87d8-c339ccde1a8f",
    "round_label": "Round 1",
    "deadline_at": "2027-04-21T23:59:00-04:00",
    "timezone": "America/New_York",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://theartofapplying.com/deferred-mba-programs/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "92e8d7f6-1c95-5c36-a103-bf5cb04b8fbe",
    "program_id": "23487310-a878-58be-87d8-c339ccde1a8f",
    "round_label": "Round 2",
    "deadline_at": "2027-07-14T23:59:00-04:00",
    "timezone": "America/New_York",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://theartofapplying.com/deferred-mba-programs/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "e85493ed-5385-5a02-81d9-6b73fce74fc7",
    "program_id": "31b96f71-1fc2-5f38-88b2-050b2c05e139",
    "round_label": "Deferred MBA Deadline",
    "deadline_at": "2027-04-01T23:59:00-04:00",
    "timezone": "America/New_York",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://theartofapplying.com/deferred-mba-programs/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "067907cc-cfc3-5e4b-9f0b-93f8b79c4caf",
    "program_id": "94125cc0-7367-5ef8-ba51-aae69325e9b7",
    "round_label": "2027 Stages (Verify)",
    "deadline_at": null,
    "timezone": "Europe/London",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://www.sbs.ox.ac.uk/programmes/degrees/msc-financial-economics",
    "last_verified_at": null
  },
  {
    "id": "e20ba501-e978-5fe6-be69-4948ad71dc81",
    "program_id": "26fbff6f-58b7-5dc2-9063-da8a79a42fdb",
    "round_label": "2027 Intake (Verify)",
    "deadline_at": null,
    "timezone": "Europe/London",
    "is_rolling": true,
    "confidence": "unverified",
    "source_url": "https://www.jbs.cam.ac.uk/programmes/mphil-management/",
    "last_verified_at": null
  },
  {
    "id": "be2e3b94-1335-5726-a91c-bd45116ede65",
    "program_id": "b0516bcc-c56d-5e16-8201-1bc8a38adb1d",
    "round_label": "Rolling (Funding Cutoff)",
    "deadline_at": "2027-04-22T23:59:00+01:00",
    "timezone": "Europe/London",
    "is_rolling": true,
    "confidence": "tracker",
    "source_url": "https://gradbrew.com/mim-in-uk",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "5ce764e1-fc94-5671-bbc2-9b055e423ece",
    "program_id": "1fd7655f-e27c-529a-ae24-2b7228b99122",
    "round_label": "Rolling (Funding Cutoff)",
    "deadline_at": "2027-04-22T23:59:00+01:00",
    "timezone": "Europe/London",
    "is_rolling": true,
    "confidence": "tracker",
    "source_url": "https://www.lse.ac.uk/study-at-lse/graduate/msc-finance-full-time",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "d5b50cbc-2b9f-5efc-8482-e2939d871812",
    "program_id": "d5577afc-c985-5afa-991c-f2314ffd809a",
    "round_label": "Non-EU Rolling (Verify)",
    "deadline_at": null,
    "timezone": "Europe/Berlin",
    "is_rolling": true,
    "confidence": "unverified",
    "source_url": "https://www.whu.edu/en/programs/master-in-management/",
    "last_verified_at": null
  },
  {
    "id": "1869368b-fcf3-5d23-9a1a-703634d41ee4",
    "program_id": "9da94e17-aba0-5419-9bda-b160b44b259c",
    "round_label": "Fall 2027 Window (Verify)",
    "deadline_at": null,
    "timezone": "Europe/Berlin",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://www.bwl.uni-mannheim.de/en/programs/mmm/",
    "last_verified_at": null
  },
  {
    "id": "ee800bd2-fd1c-5c9b-aac3-aa938fe4551d",
    "program_id": "2bfa0273-7dd0-5c79-aff7-4caeb6c688b1",
    "round_label": "2027 Intake (Verify)",
    "deadline_at": null,
    "timezone": "Europe/Stockholm",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://www.hhs.se/en/education/msc/mbm/",
    "last_verified_at": null
  },
  {
    "id": "c4c6515c-8ab0-5bde-a830-8a9e4a9ea798",
    "program_id": "efaa9bc8-3a18-5161-938d-ada8bd21f377",
    "round_label": "Non-EU Deadline (Verify)",
    "deadline_at": null,
    "timezone": "Europe/Copenhagen",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://www.cbs.dk/en/study/graduate",
    "last_verified_at": null
  },
  {
    "id": "57754b65-4a2e-523f-b060-c6cb71037916",
    "program_id": "4c4c86ae-61e1-5391-81f5-4dd4c97b1ef7",
    "round_label": "2027-29 Application Form",
    "deadline_at": "2026-11-26T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.masaischool.com/blog/fms-delhi-mba-admission/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "bada6f09-e833-52ca-a5e7-81dd6eb6e57d",
    "program_id": "376d060f-3c85-550d-8371-9ede146812a5",
    "round_label": "Extended Application Cutoff",
    "deadline_at": "2026-12-08T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://admissionshala.com/blog/340-mba-application-deadlines-december-2026-iift-iima-bpgp-sibm-other-b-schools",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "d9534de4-9aa7-50bb-8469-82390131605f",
    "program_id": "0539d5e3-038f-555b-92e2-3ba735673dea",
    "round_label": "Extended Application Cutoff",
    "deadline_at": "2026-12-08T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.masaischool.com/blog/iift-mba-admission-process/",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "99ea0fa9-10ea-5515-980b-bec0e32ee57d",
    "program_id": "d1cb7096-07cf-51fe-88d9-cc31b1d2c774",
    "round_label": "Full-Time MBA (Post-CAT Form)",
    "deadline_at": null,
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://iimmumbai.ac.in",
    "last_verified_at": null
  },
  {
    "id": "977284d7-fa7a-5db1-9e0e-50217f017aee",
    "program_id": "cf8bc574-5e66-54b8-81ac-95fa1d9f789b",
    "round_label": "Post-CAT Shortlist Registration",
    "deadline_at": null,
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://www.iimshillong.ac.in",
    "last_verified_at": null
  },
  {
    "id": "c658092b-294e-5900-b260-14acb68cf42e",
    "program_id": "59921477-5d83-5ca2-8d91-996c92e4b9e8",
    "round_label": "MBA 2027-29 Form",
    "deadline_at": "2027-01-25T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://admissionshala.com/blog/340-mba-application-deadlines-december-2026-iift-iima-bpgp-sibm-other-b-schools",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "b82f39de-fb9a-5b23-942f-f95d1f383dcb",
    "program_id": "736201ad-0d48-5b32-b2f2-d12ae8de72dd",
    "round_label": "MBA 2027-29 Form (Verify)",
    "deadline_at": null,
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://www.som.iitb.ac.in",
    "last_verified_at": null
  },
  {
    "id": "74a1f84a-e03d-5fa2-8801-7d7b2e47c887",
    "program_id": "36f96602-c29b-5141-af3b-d4da4d907bb0",
    "round_label": "Round 2",
    "deadline_at": "2027-01-24T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://admissionshala.com/blog/340-mba-application-deadlines-december-2026-iift-iima-bpgp-sibm-other-b-schools",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "dc1b7e0a-1a4b-586b-86c6-a4ed3d9e2381",
    "program_id": "07e320c2-bab6-54e2-a0fc-5b3400793891",
    "round_label": "MICAT-II Registration",
    "deadline_at": "2027-01-30T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://admissionshala.com/blog/340-mba-application-deadlines-december-2026-iift-iima-bpgp-sibm-other-b-schools",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "c50c176d-a75e-5370-bdb8-43f8ac8452c2",
    "program_id": "e863e880-0f4e-56cd-904f-79a53329b78e",
    "round_label": "SNAP 2026 Registration",
    "deadline_at": "2026-11-25T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.sibmpune.edu.in",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "94597298-b785-54a4-8e75-ed9ed6d29258",
    "program_id": "d820184c-5d66-5fac-b968-8138ad3dd99a",
    "round_label": "SNAP 2026 Registration",
    "deadline_at": "2026-11-25T23:59:00+05:30",
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "tracker",
    "source_url": "https://www.scmhrd.edu",
    "last_verified_at": "2026-12-14"
  },
  {
    "id": "88446855-f2f7-5dbb-8716-664a7457a03b",
    "program_id": "ccc4cc15-ddb1-5207-87df-447d1e4a1840",
    "round_label": "MAH-MBA CET / CAP 2027 (Verify)",
    "deadline_at": null,
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://jbims.edu",
    "last_verified_at": null
  },
  {
    "id": "cd94c38f-b627-5ac9-b9b2-94f924a66038",
    "program_id": "b0b2d5e9-3883-5282-9103-7d62836e4cea",
    "round_label": "2027-29 Application (Verify)",
    "deadline_at": null,
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://admissions.tiss.edu",
    "last_verified_at": null
  },
  {
    "id": "d8342b54-1a9a-5ea6-82da-520cedc071a6",
    "program_id": "20cb48e5-aecf-56a8-b577-685ecd2bd8d8",
    "round_label": "2027-29 Form (Verify)",
    "deadline_at": null,
    "timezone": "Asia/Kolkata",
    "is_rolling": false,
    "confidence": "unverified",
    "source_url": "https://xim.edu.in",
    "last_verified_at": null
  }
];

const SEED_APPLICATIONS: Application[] = [
  {
    "id": "d5a6434f-c859-5c47-84d7-502828ab5778",
    "program_id": "960f00b7-c08e-5224-945a-47cdbce4d393",
    "status": "shortlisted",
    "target_round_id": "8ea68397-a689-50dc-b0f4-cdd4cfbf70d5",
    "applied_on": null,
    "notes": null
  },
  {
    "id": "3b5b9c24-0fed-564f-9981-0b04f6370d16",
    "program_id": "acb890cc-4487-521b-b535-335d0fbf0f44",
    "status": "shortlisted",
    "target_round_id": "49923d60-583b-514f-be58-c8cc04d736e9",
    "applied_on": null,
    "notes": null
  },
  {
    "id": "08d2ebc7-fd2a-5e3c-90e8-539192f7ea16",
    "program_id": "77aab760-3688-5a15-bcd0-e3d3571967cc",
    "status": "preparing",
    "target_round_id": "e901abcc-5d11-510a-beb3-1e10345b7c72",
    "applied_on": null,
    "notes": null
  },
  {
    "id": "672e0951-1f3c-5e36-bf45-021fe0625cca",
    "program_id": "e1ca9010-a3f6-54de-bc8b-a4bfc2898718",
    "status": "preparing",
    "target_round_id": "9e39ee67-5f4a-5dc1-b510-3ad69815f6ca",
    "applied_on": null,
    "notes": null
  },
  {
    "id": "2a6fa3c6-cd9d-54de-9838-7ee9c081faa2",
    "program_id": "a103c7f5-7972-53e9-9706-3091a919449f",
    "status": "shortlisted",
    "target_round_id": "0f8980b6-451b-5037-9acd-1d53d3db574b",
    "applied_on": null,
    "notes": null
  }
];

const SEED_TASKS: Task[] = [
  {
    "id": "9ff5845c-c1a1-59d7-b1ac-d03689bb3029",
    "application_id": "d5a6434f-c859-5c47-84d7-502828ab5778",
    "title": "Entrance exam score (GMAT / GRE / CAT / XAT / NMAT)",
    "due_on": null,
    "done": false
  },
  {
    "id": "1c545b6d-544d-5d35-9b70-4cab1560f483",
    "application_id": "d5a6434f-c859-5c47-84d7-502828ab5778",
    "title": "Essays & Statement of Purpose (SOP)",
    "due_on": null,
    "done": false
  },
  {
    "id": "727c5e76-68a7-5d79-8b77-3a0be479c3ee",
    "application_id": "d5a6434f-c859-5c47-84d7-502828ab5778",
    "title": "Letters of Recommendation (LORs)",
    "due_on": null,
    "done": false
  },
  {
    "id": "16f76c90-74a3-53a4-8ded-6986af0c7ecf",
    "application_id": "d5a6434f-c859-5c47-84d7-502828ab5778",
    "title": "Academic transcripts & degree certificate",
    "due_on": null,
    "done": false
  },
  {
    "id": "d29efe59-0b04-535a-bc06-8b3b8f50ad13",
    "application_id": "d5a6434f-c859-5c47-84d7-502828ab5778",
    "title": "English proficiency test (IELTS / TOEFL / waiver)",
    "due_on": null,
    "done": false
  },
  {
    "id": "3e485184-72f0-523a-8617-21013588c3db",
    "application_id": "d5a6434f-c859-5c47-84d7-502828ab5778",
    "title": "Resume / CV & interview preparation",
    "due_on": null,
    "done": false
  },
  {
    "id": "2ac0fc5c-c8ad-5547-be18-bf27ecd11382",
    "application_id": "3b5b9c24-0fed-564f-9981-0b04f6370d16",
    "title": "Entrance exam score (GMAT / GRE / CAT / XAT / NMAT)",
    "due_on": null,
    "done": false
  },
  {
    "id": "c1f6130c-7395-5ebb-a372-2946a483b7a9",
    "application_id": "3b5b9c24-0fed-564f-9981-0b04f6370d16",
    "title": "Essays & Statement of Purpose (SOP)",
    "due_on": null,
    "done": false
  },
  {
    "id": "e28c5ce9-a29a-5307-995e-72bcb3d9e891",
    "application_id": "3b5b9c24-0fed-564f-9981-0b04f6370d16",
    "title": "Letters of Recommendation (LORs)",
    "due_on": null,
    "done": false
  },
  {
    "id": "3ab5ac2d-a7dd-5c77-a1ac-58c29c54bccf",
    "application_id": "3b5b9c24-0fed-564f-9981-0b04f6370d16",
    "title": "Academic transcripts & degree certificate",
    "due_on": null,
    "done": false
  },
  {
    "id": "d9d9bafe-87fb-5dc9-a466-2b0be76dea3b",
    "application_id": "3b5b9c24-0fed-564f-9981-0b04f6370d16",
    "title": "English proficiency test (IELTS / TOEFL / waiver)",
    "due_on": null,
    "done": false
  },
  {
    "id": "5bb0cc9e-fcb9-5a34-be68-591c9a156029",
    "application_id": "3b5b9c24-0fed-564f-9981-0b04f6370d16",
    "title": "Resume / CV & interview preparation",
    "due_on": null,
    "done": false
  },
  {
    "id": "d12d1ddf-41b6-5962-b722-c5f37ef3f8dc",
    "application_id": "08d2ebc7-fd2a-5e3c-90e8-539192f7ea16",
    "title": "Entrance exam score (GMAT / GRE / CAT / XAT / NMAT)",
    "due_on": null,
    "done": false
  },
  {
    "id": "2a00217b-526c-5ce2-9856-ba8860ae97e2",
    "application_id": "08d2ebc7-fd2a-5e3c-90e8-539192f7ea16",
    "title": "Essays & Statement of Purpose (SOP)",
    "due_on": null,
    "done": false
  },
  {
    "id": "67ab8fbd-2b27-568a-ae82-cda5d778d800",
    "application_id": "08d2ebc7-fd2a-5e3c-90e8-539192f7ea16",
    "title": "Letters of Recommendation (LORs)",
    "due_on": null,
    "done": false
  },
  {
    "id": "e7b9c99d-c47c-5696-aacb-eddfb13fba5b",
    "application_id": "08d2ebc7-fd2a-5e3c-90e8-539192f7ea16",
    "title": "Academic transcripts & degree certificate",
    "due_on": null,
    "done": false
  },
  {
    "id": "f9a3b31e-f8e0-5582-ab72-930e1657f99c",
    "application_id": "08d2ebc7-fd2a-5e3c-90e8-539192f7ea16",
    "title": "English proficiency test (IELTS / TOEFL / waiver)",
    "due_on": null,
    "done": false
  },
  {
    "id": "bde7e218-2b5e-5c6f-94e0-b276a6ad5dce",
    "application_id": "08d2ebc7-fd2a-5e3c-90e8-539192f7ea16",
    "title": "Resume / CV & interview preparation",
    "due_on": null,
    "done": false
  },
  {
    "id": "2b01c8ea-a777-50c7-9ddf-29c9c8536767",
    "application_id": "672e0951-1f3c-5e36-bf45-021fe0625cca",
    "title": "Entrance exam score (GMAT / GRE / CAT / XAT / NMAT)",
    "due_on": null,
    "done": false
  },
  {
    "id": "568bcb72-f0bf-5311-a870-f2331aa6713f",
    "application_id": "672e0951-1f3c-5e36-bf45-021fe0625cca",
    "title": "Essays & Statement of Purpose (SOP)",
    "due_on": null,
    "done": false
  },
  {
    "id": "7db0e42f-874c-5fb6-91db-724e0965e71c",
    "application_id": "672e0951-1f3c-5e36-bf45-021fe0625cca",
    "title": "Letters of Recommendation (LORs)",
    "due_on": null,
    "done": false
  },
  {
    "id": "2ca18e85-0d4d-5aa7-ad71-d2ada5f20bdf",
    "application_id": "672e0951-1f3c-5e36-bf45-021fe0625cca",
    "title": "Academic transcripts & degree certificate",
    "due_on": null,
    "done": false
  },
  {
    "id": "031caa67-7ef4-5329-b7b6-6973c6697a98",
    "application_id": "672e0951-1f3c-5e36-bf45-021fe0625cca",
    "title": "English proficiency test (IELTS / TOEFL / waiver)",
    "due_on": null,
    "done": false
  },
  {
    "id": "6fa0072d-b8f3-50c7-9450-4f7f9f58b5bd",
    "application_id": "672e0951-1f3c-5e36-bf45-021fe0625cca",
    "title": "Resume / CV & interview preparation",
    "due_on": null,
    "done": false
  },
  {
    "id": "cf72a1ab-ae10-564e-bdd1-edbfe1ed862d",
    "application_id": "2a6fa3c6-cd9d-54de-9838-7ee9c081faa2",
    "title": "Entrance exam score (GMAT / GRE / CAT / XAT / NMAT)",
    "due_on": null,
    "done": false
  },
  {
    "id": "4bd0415e-2a62-55ba-8034-647b14f74e71",
    "application_id": "2a6fa3c6-cd9d-54de-9838-7ee9c081faa2",
    "title": "Essays & Statement of Purpose (SOP)",
    "due_on": null,
    "done": false
  },
  {
    "id": "cc5a6a4d-89e9-5766-bb58-5cf3041ef80d",
    "application_id": "2a6fa3c6-cd9d-54de-9838-7ee9c081faa2",
    "title": "Letters of Recommendation (LORs)",
    "due_on": null,
    "done": false
  },
  {
    "id": "4ac650b5-96ff-5794-ac0b-60e4e58e21ce",
    "application_id": "2a6fa3c6-cd9d-54de-9838-7ee9c081faa2",
    "title": "Academic transcripts & degree certificate",
    "due_on": null,
    "done": false
  },
  {
    "id": "913eed61-b9eb-58fe-8f43-6de61beb8e98",
    "application_id": "2a6fa3c6-cd9d-54de-9838-7ee9c081faa2",
    "title": "English proficiency test (IELTS / TOEFL / waiver)",
    "due_on": null,
    "done": false
  },
  {
    "id": "bd5670c1-2d04-5a46-aeef-85f87212f68e",
    "application_id": "2a6fa3c6-cd9d-54de-9838-7ee9c081faa2",
    "title": "Resume / CV & interview preparation",
    "due_on": null,
    "done": false
  }
];

export const BASELINE_SYNC_META: SyncMeta = {
  last_synced_at: '2026-12-13T20:58:59Z',
  sync_source: 'baseline',
  total_schools: 63,
  total_programs: 118,
  newly_discovered_school_ids: [],
  changelog: [
    {
      timestamp: '2026-12-13T20:58:59Z',
      type: 'discovered',
      school_name: 'Global & India v2 Catalog',
      summary: 'Loaded 63 ranked Indian & abroad B-schools (118 programs) with credibility tiers & 2026-27 cycles.',
      source_url: null,
    },
  ],
};

export function buildSeedBundle(): SeedBundle {
  return {
    schools: SEED_SCHOOLS.map((s) => ({ ...s, accreditations: s.accreditations ? [...s.accreditations] : [] })),
    programs: SEED_PROGRAMS.map((p) => ({ ...p, tests_accepted: [...p.tests_accepted] })),
    deadlines: SEED_DEADLINES.map((d) => ({ ...d })),
    applications: SEED_APPLICATIONS.map((a) => ({ ...a })),
    tasks: SEED_TASKS.map((t) => ({ ...t })),
    syncMeta: { ...BASELINE_SYNC_META, changelog: [...BASELINE_SYNC_META.changelog] },
  };
}
