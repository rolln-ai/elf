#!/usr/bin/env python3
"""One-time migration of Westside CARES's page copy into CMS data files.

Every string below is copied from www.westsidecares.org as published on
Dec 2, 2026 (page named in each comment). Light edits only: the repeated
"Service Area / Service Hours / Closures / Flyer" accordion is stored once
(settings/hours.json), CTA labels are written in sentence case instead of
ALL CAPS, and links that were already dead are dropped (docs/inventory.md).
Don't re-run: the CMS owns these files now (see README.md).
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
C = os.path.join(ROOT, 'src', 'content')
RACK = '/wp-content/uploads/2024/06/RackCard-PrintableOnLetterPage.pdf'
FLYER = '/wp-content/uploads/2022/09/Red-Hand-Vector-Volunteer-Flyer-3.pdf'
PAYPAL = 'https://www.paypal.com/donate/?hosted_button_id=M2GPCVYNBNTYC'
MAILCHIMP = 'https://mailchi.mp/westsidecares/westside-cares-quarterly-newsletter'


def write(rel, data):
    path = os.path.join(C, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write('\n')


def L(label, url):
    return {'label': label, 'url': url}


# ------------------------------------------------------------------ settings
write('settings/site.json', {
    'name': 'Westside CARES',
    'tagline': 'Providing care and compassion to our neighbors in need',  # home page
    # /about/
    'summary': 'Westside CARES is a nonprofit collaboration of 20+ interfaith communities in El Paso County, united in care and compassion for those in need by providing crisis human services.',
    'mission': 'to provide care and compassion to our neighbors in need.',
    'vision': 'a community that honors the dignity of every neighbor.',
    'values': 'Welcoming, Honoring, Serving.',
    # footer
    'address': {'street': '2808 West Colorado Ave.', 'city': 'Colorado Springs', 'region': 'CO', 'postalCode': '80904'},
    'mapUrl': 'https://www.google.com/maps/place/Westside+Cares/@38.8502977,-104.8673989,15z',
    'phone': '719-389-0759',
    # /get-help/referrals/
    'email': 'info@westsidecares.org',
    'links': {
        'donate': PAYPAL,
        'coloradoGives': 'https://www.coloradogives.org/organization/Westside-Cares',
        'givePikesPeak': 'https://campaign.givepikespeak.org/nonprofit/westside-cares',
        'emptyStockingFund': 'https://emptystockingfundco.org/westside-cares/',
        'shop': 'https://www.bonfire.com/store/westsidecares/',
        'amazonWishlist': 'https://www.amazon.com/registry/wishlist/1SZXAN2OQT1WZ/',
        'kingSoopers': 'https://www.kingsoopers.com/o/store-services/community-rewards',
        'vehicleDonation': 'https://www.vehiclesforcharity.org/Donate/WSC.html',
        'newsletter': MAILCHIMP,
        'rackCard': RACK,
    },
    'social': {
        'facebook': 'https://www.facebook.com/westsidecares',
        'instagram': 'https://www.instagram.com/westsidecares/',
        'threads': 'https://www.threads.net/@westsidecares',
        'linkedin': 'https://www.linkedin.com/company/westside-cares/',
        'youtube': 'https://www.youtube.com/channel/UCIAiEhSF2JsEM6bGOjwXYqA',
    },
})

# "We do our best to post closure alerts in the top green banner of our website."
write('settings/alert.json', {
    'enabled': False,
    'message': '',
    'linkLabel': '',
    'linkUrl': '',
    'until': '',
})

# /about/service-area-hours/ and the accordion on every Get Help page
write('settings/hours.json', {
    'hours': 'Monday-Thursday, 9:30am-12:30pm',
    'days': [
        {'day': 'Monday', 'time': '9:30am-12:30pm'},
        {'day': 'Tuesday', 'time': '9:30am-12:30pm'},
        {'day': 'Wednesday', 'time': '9:30am-12:30pm'},
        {'day': 'Thursday', 'time': '9:30am-12:30pm'},
    ],
    'preference': 'We prefer in-person inquiries.',
    'areaIntro': 'Most of our programs require residency within our service area:',
    'boundaries': ['West of I-25', 'South of the Air Force Academy', 'East of the El Paso/Teller County Line', 'North of Fort Carson'],
    'areaDescription': 'Our agency serves the residents of the West Side of Colorado Springs and El Paso County. Our member faith communities and service boundaries are illustrated in the map, and are:',
    'areaCharacter': 'This economically and culturally diverse area, in the scenic foothills of the Front Range, includes the prestigious and affluent neighborhoods of Kissing Camels, the Garden of the Gods corridor, and the Broadmoor, the working class neighborhoods of Old Colorado City and Ivywild, the artistic and tourist town of Manitou Springs and the immigrant and disenfranchised neighborhoods of Southgate, and South Nevada.',
    'weather': 'In the case of inclement weather, Westside CARES follows the [D11 school closures](https://www.d11.org/administration/schools/weather) (full day closures only; we do not follow D11 delayed openings).',
    'closuresNote': 'We do our best to post closure alerts in the top banner of our website. For scheduled and holiday-related closures, please check the Service Area and Hours page.',
    'closures': [
        {'date': '2026-11-26', 'label': 'Thanksgiving', 'kind': 'holiday'},
        {'date': '2026-12-24', 'label': 'Christmas Day (observed)', 'kind': 'holiday'},
        {'date': '2026-12-31', 'label': 'New Years Day', 'kind': 'holiday'},
        {'date': '2027-01-18', 'label': 'Martin Luther King, Jr. Day', 'kind': 'holiday'},
        {'date': '2027-02-03', 'label': 'Staff Training', 'kind': 'training'},
        {'date': '2027-02-15', 'label': 'Presidents’ Day', 'kind': 'holiday'},
        {'date': '2027-04-06', 'label': 'Staff Training', 'kind': 'training'},
        {'date': '2027-05-31', 'label': 'Memorial Day', 'kind': 'holiday'},
        {'date': '2027-06-02', 'label': 'Staff Training', 'kind': 'training'},
        {'date': '2027-06-17', 'label': 'Juneteenth (Emancipation Day)(observed)', 'kind': 'holiday'},
        {'date': '2027-07-05', 'label': 'Independence Day (observed)', 'kind': 'holiday'},
        {'date': '2027-08-03', 'label': 'Staff Training', 'kind': 'training'},
        {'date': '2027-09-06', 'label': 'Labor Day', 'kind': 'holiday'},
        {'date': '2027-10-11', 'label': 'Indigenous Day', 'kind': 'holiday'},
        {'date': '2027-11-25', 'label': 'Thanksgiving', 'kind': 'holiday'},
        {'date': '2027-12-27', 'label': 'Christmas Day (observed)', 'kind': 'holiday'},
    ],
    'flyer': 'To make it simpler for friends and neighbors to learn about our services, we’ve created an easy-to-share rack card. Please view, share, download and/or print at:',
})

# Home page. Their home page carries the tagline, Get Help / Give Help, and the
# October 2026 portrait series; the other lines are their own words from the
# pages named.
write('settings/home.json', {
    'headline': 'Providing care and compassion to our neighbors in need',
    'intro': 'Westside CARES is a nonprofit collaboration of 20+ interfaith communities in El Paso County, united in care and compassion for those in need by providing crisis human services.',
    'getHelp': {
        'title': 'Get Help',
        # /get-help/
        'text': 'Whatever brought you to this page, we are glad you’re here.',
        'label': 'Get help',
    },
    'giveHelp': {
        'title': 'Give Help',
        # /give-help/
        'text': 'Whether you have time, talent, or treasure to offer our beloved community, we are glad you’re here.',
        'label': 'Give help',
    },
    'servicesTitle': 'Westside CARES is currently able to offer support in the following categories:',
    'portraitsAlt': 'Portraits of Westside CARES neighbors, taken in October 2026',
    'portraits': [
        'portrait-14', 'portrait-18a', 'portrait-03', 'portrait-15b', 'portrait-12', 'portrait-24', 'portrait-22a',
        'portrait-23', 'portrait-11', 'portrait-09b', 'portrait-21c', 'portrait-20', 'portrait-19', 'portrait-10',
        'portrait-13', 'portrait-05', 'portrait-08', 'portrait-17', 'portrait-02', 'portrait-06', 'portrait-04',
    ],
})

# ------------------------------------------------------------------ pages
write('pages/get-help.json', {
    'title': 'Get Help',
    'description': 'Westside CARES offers food, clothing, hygiene, mail, health, rent and utility help, seasonal programs and referrals to neighbors on the west side of Colorado Springs.',
    'lede': 'Thank you for reaching out across cyberspace to explore options for support. Whatever brought you to this page, we are glad you’re here.',
    'servicesIntro': 'Westside CARES is currently able to offer support in the following categories:',
})

write('pages/food.json', {
    'title': 'Food',
    'summary': 'Groceries at six pantries, SNAP sign-up help, snack bags and a weekly hot meal.',
    'description': 'Westside CARES offers groceries at six Colorado Springs pantries to anyone in need, help signing up for SNAP, snack bags and a weekly hot meal.',
    'lede': 'Westside CARES offers groceries at six Colorado Springs pantries to anyone in need. We also assist with signing up for SNAP benefits, and offer snack bags and occasional hot meals from our central office.',
    'pantriesTitle': 'Pantries',
    'pantries': [
        {'day': 'Mondays', 'name': 'Sacred Heart Pantry', 'times': ['Noon – 2:00 pm'], 'note': '', 'directions': 'https://goo.gl/maps/9g4oXMZQhQiapCHh9', 'image': 'sacred-heart'},
        {'day': 'Tuesdays', 'name': 'Westside Global Methodist Pantry', 'times': ['11:00 am – 2:00 pm'], 'note': 'Commodities also offered.', 'directions': 'https://goo.gl/maps/Vw6ia13sceBrq5LA6', 'image': 'westside-global-methodist'},
        {'day': '2nd and 4th Tuesdays of the Month', 'name': 'Church in the Wildwood Pantry', 'times': ['1:30 pm – 3:00 pm'], 'note': 'Serving residents in Manitou through Ute Pass', 'directions': 'https://goo.gl/maps/3kahLmTodkg5yZ1q7', 'image': 'church-in-the-wildwood'},
        {'day': 'Wednesdays', 'name': 'St. Andrew’s Community Pantry', 'times': ['Seniors (60+): 12:00 – 12:30pm', 'General Public: 12:30 – 2:00 pm'], 'note': 'Market Style Shopping', 'directions': 'https://www.google.com/maps/dir//802+Manitou+Ave,+Manitou+Springs,+CO+80829', 'image': 'st-andrews'},
        {'day': 'Wednesdays', 'name': 'Westside Community Center Pantry', 'times': ['1:00pm-3:00pm'], 'note': '', 'directions': 'https://g.page/WestsideCommunityCenter80904?share', 'image': 'westside-community-center'},
        {'day': 'Thursdays', 'name': 'Sacred Heart Pantry', 'times': ['Noon – 2:00 pm'], 'note': '', 'directions': 'https://goo.gl/maps/9g4oXMZQhQiapCHh9', 'image': 'sacred-heart'},
        {'day': 'Thursdays', 'name': 'St. Andrew’s Community Pantry', 'times': ['6:00-7:00pm'], 'note': 'Market Style Shopping', 'directions': 'https://www.google.com/maps/dir//802+Manitou+Ave,+Manitou+Springs,+CO+80829', 'image': 'st-andrews'},
        {'day': 'Fridays', 'name': 'St. Andrew’s Community Pantry', 'times': ['12:00 – 1:00 pm'], 'note': 'Curbside Pickup', 'directions': 'https://www.google.com/maps/dir//802+Manitou+Ave,+Manitou+Springs,+CO+80829', 'image': 'st-andrews'},
    ],
    'sections': [
        {
            'id': 'snap', 'heading': 'SNAP Assistance', 'image': 'benefits-in-action', 'imageAlt': 'Benefits in Action logo',
            'body': 'Westside CARES is pleased to offer on-site SNAP assistance in partnership with **Benefits in Action.**\n\n**Visit Monday through Thursday, 9:30am – 12:30pm.** (Benefits in Action also provides [onsite assistance with Medicaid](/get-help/health/#medicaid) on Wednesday and Thursday.)\n\nFor SNAP phone support, **call Wednesdays between 9:30 am – Noon.**',
            'links': [L('Call 719-937-4547', 'tel:+17199374547')],
        },
        {
            'id': 'hot-meal', 'heading': 'Weekly Hot Meal', 'image': 'food-trucks-against-homelessness', 'imageAlt': 'Food Trucks Against Homelessness logo',
            'body': 'We are honored to partner with [**Food Trucks Against Homelessness**](https://www.facebook.com/FoodTrucksAgainstHomelessness/) to bring the community together around freshly prepared meals.\n\n**Mondays at Westside CARES**  \n**Between 11:00 am – 12:30 pm**',
            'links': [],
        },
    ],
})

write('pages/clothing-hygiene-mail.json', {
    'title': 'Clothing, Hygiene, Mail & More',
    'summary': 'A safe place to get your mail, practical clothing, ID and vital documents, hygiene items and housing navigation.',
    'description': 'Westside CARES offers a safe place to receive mail, practical clothing, help getting ID and vital documents, hygiene items, housing navigation and transportation referrals.',
    'lede': 'Westside CARES offers several services from its main office that can help you. Whether you’re in a transition and need a safe place to get your mail, or you’re interviewing for jobs and need assistance with clothing, or you need help getting your vital documents, we invite you to visit with one of our neighbor advocates in person to see how we may be able to help.',
    'listIntro': 'If you live within our service area, Westside CARES can provide the following, most of which require a brief visit with a neighbor advocate:',
    'sections': [
        {'id': 'mail', 'heading': 'A Safe Place to Receive Your Mail', 'body': '', 'links': []},
        {'id': 'clothing', 'heading': 'Practical or Functional Clothing', 'body': '', 'links': []},
        {'id': 'id-documents', 'heading': 'Assistance Attaining Identification Cards and Vital Documents', 'body': '', 'links': []},
        {'id': 'hygiene', 'heading': 'Hygiene Items and Personal Protective Equipment', 'body': '', 'links': []},
        {'id': 'housing-navigation', 'heading': 'Housing Navigation', 'body': '*We’ll support you as you consider changing your housing arrangements.*', 'links': []},
        {'id': 'transportation', 'heading': 'Referrals for Transportation Assistance', 'body': '*Sometimes we can help with bus passes for work or medical appointments.*', 'links': []},
    ],
})

write('pages/health.json', {
    'title': 'Health',
    'summary': 'An onsite nurse, nurse practitioners and a behavioral health provider, plus Medicaid help.',
    'description': 'Westside CARES offers consultations with an onsite nurse for uninsured and under-insured patients on the west side of El Paso County, with Fountain Valley Healthcare.',
    'lede': 'Westside CARES is proud to offer consultations with an onsite nurse for uninsured and under-insured patients on the west side of El Paso County.',
    'sections': [
        {
            'id': 'general-health', 'heading': 'General Health Concerns', 'image': 'fountain-valley-healthcare', 'imageAlt': 'Fountain Valley Healthcare logo',
            'body': 'Westside CARES is grateful to have the partnership of [Fountain Valley Healthcare](https://fountainvalleyhealthcare.com), whose practitioners provide on-site medical and mental health support, including nurse practitioner and behavioral health provider consultations for neighbors regardless of their insurance status. This collaboration, paired with our dedicated volunteer nurses, expands access to basic health services and supportive care as part of [Westside CARES’ mission](/about/).\n\nNurses are currently available **Monday – Thursday from 9:30 am – 12:30 pm** and can help with general health concerns, some prescriptions, some co-pays, some emergency dental care, and some vision assistance. Nurse Practitioners are available **Monday – Wednesday from 9:30am – 12:30pm.** Behavioral health provider is available **Tuesday from 9:30am – 12:30pm.**',
            'links': [],
        },
        {
            'id': 'medicaid', 'heading': 'Medicaid',
            'body': 'Westside CARES is pleased to offer support with Medicaid on Mondays and Tuesdays. Currently, we are not able to offer Medicaid support on Wednesdays and Thursdays, but please check back as we are training new volunteers to help with this vital service.',
            'links': [],
        },
    ],
    'team': [
        {'name': 'Carla', 'role': 'Volunteer RN', 'photo': 'carla'},
        {'name': 'Eric, Psych D, LPC', 'role': 'Fountain Valley Healthcare', 'photo': 'eric'},
        {'name': 'Jamie, NP', 'role': 'Fountain Valley Healthcare', 'photo': 'jamie'},
        {'name': 'Jason, Case Manager', 'role': 'Fountain Valley Healthcare', 'photo': 'jason'},
        {'name': 'Loretta', 'role': 'Volunteer RN', 'photo': 'loretta'},
        {'name': 'Lori, NP', 'role': 'Fountain Valley Healthcare', 'photo': 'lori'},
        {'name': 'Ruby', 'role': 'Volunteer RN', 'photo': 'ruby'},
        {'name': 'Shannon, NP', 'role': 'Fountain Valley Healthcare', 'photo': 'shannon'},
        {'name': 'Vivian', 'role': 'Volunteer RN', 'photo': ''},
    ],
})

write('pages/rent-utilities.json', {
    'title': 'Rent & Utilities',
    'summary': 'Rent and mortgage assistance from the 8th of each month, and utility help through Project COPE.',
    'description': 'Westside CARES may help neighbors in its service area with rent, mortgage and utility costs. Rent assistance is in person, Monday – Thursday, 9:30am-12:30pm, from the 8th of each month.',
    'lede': 'Westside CARES is pleased to assist with housing needs whenever possible. If you live within our service area, Westside CARES may be able to provide the following:',
    'sections': [
        {
            'id': 'rent', 'heading': 'Rent & Mortgage Assistance',
            'body': 'Due to extraordinary volume of requests, Westside CARES’ rent and mortgage assistance program pause from the 1-7th of each month, as additional opportunities for support are available during this time period at [other agencies](/get-help/referrals/). On and after the 8th of each month, rent assistance will be conducted in-person at our central office, 2808 W Colorado Avenue, Monday – Thursday, 9:30am-12:30pm. To minimize your wait time and ensure you are seen, please arrive early to consult with our rental assistance experts, and do not hesitate to call us at 719-389-0759 about eligibility criteria, times of service, and other information about the program.\n\nYou may be eligible to receive help if you currently live within our [service area](/about/service-area-hours/), have a valid government-issued ID, and if you have not received rental help from Westside CARES before. For additional information about whether your family qualifies for rental assistance, and what other resources might be available, please call or visit us in person.\n\n*Please note that preference may be given to households that have been in their current home for 6 months or longer, households that have a plan to weather the current financial crisis, and households that are caught up with rent and are looking for help with next month’s rent.*\n\nFor additional resources for rent, please visit the [referrals page](/get-help/referrals/).',
            'links': [L('Call 719-389-0759', 'tel:+17193890759'), L('Visit WSC during service hours', '/about/service-area-hours/'), L('Referrals', '/get-help/referrals/')],
        },
        {
            'id': 'utilities', 'heading': 'Utilities Assistance',
            'body': 'Westside CARES is proud to partner with Colorado Springs Utilities to offer help with utility costs through Project COPE, and we offer both in-person and over-the-phone assistance. Families needing help November-April must [apply for LEAP](https://cdhs.colorado.gov/leap) before seeking help at Westside CARES, though we are happy to assist you with your application and discuss other options to maximize your assistance. Please visit us in person or call for more information.',
            'links': [L('Apply online for LEAP', 'https://cdhs.colorado.gov/leap'), L('Visit WSC during service hours', '/about/service-area-hours/'), L('Call 719-389-0759', 'tel:+17193890759')],
        },
        {
            'id': 'home', 'heading': 'Other Home-Related Help',
            'body': 'Westside CARES’ [referral page](/get-help/referrals/) is a good source of information about other possible help with your home costs, including weatherization and maintenance support. This page also contains resources for renters facing eviction.',
            'links': [L('Referrals', '/get-help/referrals/')],
        },
    ],
})

write('pages/seasonal.json', {
    'title': 'Seasonal Programs',
    'summary': 'Back-to-school help, Thanksgiving help and Adopt-a-Family through local schools, and community clean-ups.',
    'description': 'Westside CARES partners with local school districts on back-to-school, Thanksgiving and Adopt-a-Family help, and with neighbors on Fountain Creek clean-ups.',
    'lede': 'Westside CARES is pleased to offer the following seasonal programs and opportunities in our community:',
    'sections': [
        {
            'id': 'school-holidays', 'heading': 'Back to School Help, Thanksgiving Help & Adopt-a-Family Programs',
            'body': 'Westside CARES is proud to partner with local school districts to identify families who could use a little help at back-to-school time and over the holidays. Please speak to your school counselor for details about programs that may be available at your school.',
            'links': [],
        },
        {
            'id': 'clean-ups', 'heading': 'Community Clean-Ups',
            'body': 'Westside CARES is honored to partner with our neighbors, the OCC Trash Fairies, and several other groups to clean up a section of the Fountain Creek Bed a few times a year. If you are interested in beautifying our local community in this fun way, please check our [events page](/about/events/) for the next opportunity.',
            'links': [L('Events', '/about/events/')],
        },
    ],
})

write('pages/referrals.json', {
    'title': 'Referrals',
    'summary': 'Resource guides, health, meals, pantries, rent help, legal help for renters, shelters and more.',
    'description': 'Westside CARES’ referral list: resource guides, health care, meals and pantries on the west side, rent and mortgage help, legal resources for renters, shelters and other resources.',
    'lede': 'Welcome to the most frequently updated page on our site. We try hard to keep this page current, but recognize that there are other resource lists available and programs at other organizations may change rapidly. If you see inaccurate listings here, or have a suggested resource, please email us at [info@westsidecares.org](mailto:info@westsidecares.org) to let us know.',
    'sections': [
        {'id': 'guides', 'heading': 'Resource Guides We Love', 'links': [], 'body':
         '- [211 (dial this number from your phone)](tel:211)\n- [Newly Updated: Helping Hands](/wp-content/uploads/2025/05/Helping-Hands-05.12.25.pdf)\n- [Get Help](https://gethelp.com/about/)\n- [Front Range Nonprofits Referral Guide](https://static1.squarespace.com/static/5f049e9584df703b3edee6b5/t/6035384eeac3d942986ad115/1614100559556/Referral+Guide_+Front+Range+Nonprofits.pdf)'},
        {'id': 'health', 'heading': 'General Health', 'links': [], 'body':
         'In addition to our onsite Community Nurse, we also recommend [Peak Vista](https://www.peakvista.org/), [Mission Medical](https://www.missionmedicalclinic.org/), and the [SET Clinics](https://www.centura.org/location/set-family-medical-clinics) for your everyday healthcare needs.\n\nIf you are insured by Health First Colorado (Medicaid), learn about possible benefits of your insurance (and get referrals) from [CCHA](https://www.cchacares.com/).\n\nIf you are experiencing mental health challenges, reaching out to [Diversus Health](https://diversushealth.org/) is a great place to start. If you are in crisis, [Colorado Crisis Services](https://coloradocrisisservices.org/) offers support.'},
        {'id': 'covid', 'heading': 'COVID Testing and Vaccines', 'links': [], 'body':
         'Information about testing sites is available [here](https://www.elpasocountyhealth.org/covid-19-testing-information).\n\nFind your closest vaccine site [here](https://covid19.colorado.gov/vaccine/where-you-can-get-vaccinated).'},
        {'id': 'meals', 'heading': 'Meals & More', 'links': [], 'body':
         'In addition to [our pantries and onsite food offerings](/get-help/food/), we are aware of the following resources on the west side:\n\n**Wednesday, 3:00pm & Sunday, 3:00pm**  \nGrab and go meals, some clothing available  \nChurch of the Lord of Glory, 500 W. Bijou St\n\n**Saturday, 8:00am**  \nMore Than a Meal, Limited Clothing & Breakfast  \nLegacy Wesleyan Church, 502 N Walnut St.\n\n**Sunday Breakfast, 9:00am**  \nThe Sanctuary Church, 1930 W. Colorado Ave.'},
        {'id': 'pantries', 'heading': 'Food Pantries', 'links': [], 'body':
         'In addition to [our pantries and onsite food offerings](/get-help/food/), we are aware of the following resources on the west side:\n\n**Sunday Pantry, 12:30pm – 2:00pm**  \nLiving Hope Church, 640 Manitou Blvd\n\n**Monday-Thursday Pantry, 1:00pm – 4:00pm**  \nCalvary Worship Center, 501 Castle Rd (& 30th Street)\n\n**Wednesday Pantry, 9:00am – 1:00pm**  \nLegacy Wesleyan Church, 502 N Walnut St.\n\n**Thursday Pantry, 9:30am – 11:00am**  \nPleasant Valley Baptist Church, 3010 W. Bijou St.\n\n**Saturday Pantry, 1:00pm – 3:00pm**  \nThe Sanctuary Church, 1930 W. Colorado Ave.'},
        {'id': 'rent', 'heading': 'Rent & Mortgage Help', 'links': [], 'body':
         '*Please note that the City/State resources listed below often take the longest to access. We encourage you to reach out to any organization that may be able to help, as early as you can.*\n\n- The [Community Economic Defense Project](https://cedproject.org/) can assist with [Colorado Emergency Rental Assistance](https://doh.colorado.gov/emergency-rental-assistance) daily and monthly random selection lotteries.\n- [Catholic Charities](https://www.ccharitiescc.org/get-help/rent-utility-services/#menu) (open as they are able to process applications. Please check back regularly for availability)\n- [Mercy’s Gate](https://mercysgatecs.org/accessing-services/direct-services/)\n- [Home Front Military Network (veterans only)](https://homefrontmilitarynetwork.org/)\n- [Family Promise (families with children under 18 only)](https://www.ihn-cos.org/contact)\n- [Colorado Health Network (people living with HIV only)](https://coloradohealthnetwork.org/support-services/housing/)'},
        {'id': 'legal', 'heading': 'Legal Resources for Renters', 'links': [], 'body':
         '- [Colorado Legal Services](https://mcusercontent.com/8be1b9c8ea93bc6836a13d525/files/77e5955b-f375-e765-374b-837ee7e3dfe4/CLS_Aug2021_FINAL_HOUSING_FLYER_PDF.pdf)\n- [The Justice Center](https://www.justicecentercos.org/tenant-toolkit)\n- [COVID Eviction Defense Project](https://cedproject.org/)'},
        {'id': 'shelters', 'heading': 'Shelters', 'links': [], 'body':
         'Our community has one low-barrier shelter option for adults: [Springs Rescue Mission](https://www.springsrescuemission.org/). The [RJ Montgomery Center](https://coloradosprings.salvationarmy.org/colorado_springs_corps/provide-shelter/) accepts families with young people. Youth seeking shelter may visit [The Place](https://theplacecos.org/). Additional shelter options include Family Promise (for families) and TESSA (for survivors of domestic violence).'},
        {'id': 'other', 'heading': 'Other Resources', 'links': [], 'body':
         'If you believe you’re eligible for student loan debt forgiveness, you can [apply here](https://studentaid.gov/debt-relief/application).\n\nIf you have lost your job and need resources, we recommend [Pikes Peak Workforce Center](https://ppwfc.org/short-term-certifications/).\n\nEnergy Resource Center offers free weatherization services to homes and apartments that income-qualify. Learn more [here](https://www.erc-co.org/).\n\nEnergy Outreach Colorado has allocated extra funding to help people with utility bills during this time and [Community Economic Defense Project](https://cedproject.org/) can help with applications. Learn more: [www.energyoutreach.org](https://www.energyoutreach.org/)\n\nIf you are searching for a job or need resources to help you get an education, [this site](https://www.mycoloradojourney.com/journey) will help you set and achieve goals.\n\nIf you have a child under 18 at home, or are currently pregnant (or share a residence with someone who is), you may be eligible for TANF disaster assistance funding.\n\nThe Social Security Administration is now offering more robust phone support. They can be reached at 888-880-0688, and you can schedule an appointment if necessary.\n\nFEMA is offering assistance with burial costs for families of people who lost their life to COVID-19. [Learn more here](https://www.fema.gov/disasters/coronavirus/economic/funeral-assistance/faq).'},
    ],
})

write('pages/give-help.json', {
    'title': 'Give Help',
    'description': 'Volunteer, donate, give in-kind, read the newsletters or sign up for email updates from Westside CARES.',
    'lede': 'Thank you for considering Westside CARES as a philanthropic partner. Whether you have time, talent, or treasure to offer our beloved community, we are glad you’re here.',
    'listIntro': 'Westside CARES welcomes your support in the following areas:',
    'paths': [
        {'title': 'Learn About Volunteering', 'url': '/volunteer/'},
        {'title': 'Learn About Donating', 'url': '/donate/financial/'},
        {'title': 'Learn About Our In-Kind Needs', 'url': '/donate/in-kind/'},
        {'title': 'Learn All About Westside CARES', 'url': '/about/'},
        {'title': 'Catch-up With Our Newsletters & Videos', 'url': '/about/news-videos/'},
        {'title': 'Sign-up for Email Updates', 'url': MAILCHIMP},
    ],
})

write('pages/donate.json', {
    'title': 'Donate',
    'description': 'Ways to give to Westside CARES: a one-time or recurring gift online, in-kind items, tax credits, IRA gifts, planned giving and more.',
    'lede': 'Westside CARES appreciates your interest in supporting our work of providing compassion and care to neighbors in need. Below, you’ll find information on all the different ways you can contribute to our mission. Whether you’re interested in donating essential in-kind items, maximizing your tax benefit, creating an enduring legacy through planned giving, making a generous one-time gift online, or sustaining our work through regularly scheduled donations, we thank you for making a difference.',
    'donateLabel': 'Donate now',
    'paths': [
        {'title': 'Learn About Donating', 'url': '/donate/financial/'},
        {'title': 'Learn About Our In-Kind Needs', 'url': '/donate/in-kind/'},
    ],
})

write('pages/financial.json', {
    'title': 'Financial donations',
    'description': 'Give to Westside CARES by card through PayPal or Colorado Gives, by check, with stock, through the Homeless Contribution Tax Credit, an IRA, your will, a vehicle, or while you shop.',
    'lede': 'At Westside CARES, we recognize that philanthropy is personal. Everyone gives in different ways, and for different reasons, and we strive to provide many options for your personal philanthropy. Ultimately, we know that a gift to charity is an investment in hope – and we appreciate the opportunity serve as the conduit between your deepest aspirations for our community and the neighbors who need our help the most.',
    'sections': [
        {'id': 'gift', 'heading': 'Make a One-time or Recurring Gift', 'body':
         'Thank you for considering supporting Westside CARES’ services and programs. There are many ways to contribute, depending on your preferences.\n\n- To make a one-time or recurring gift with a **credit or debit card,** you may do so either through PayPal or through [Colorado Gives](https://www.coloradogives.org/organization/Westside-Cares).\n- If you prefer to mail **a check**, please send to: Westside CARES, 2808 W Colorado Ave., Colorado Springs, CO 80904. If you’re interested in recurring gifts mailed to Westside CARES, please contact your financial institution.\n- **To donate stock**, WSC currently uses Raymond James to receive and broker the stock. Call or email [Maryann.Stadjuhar@westsidecares.org](mailto:Maryann.Stadjuhar@westsidecares.org) for specific account and DTC information which you can provide to your broker. It is helpful to WSC if you provide the name of the stock or mutual fund to be donated and the number of shares.',
         'links': [L('Donate now (PayPal)', PAYPAL), L('Give through Colorado Gives', 'https://www.coloradogives.org/organization/Westside-Cares')]},
        {'id': 'hctc', 'heading': 'Homeless Contribution Tax Credit (formerly Enterprise Zone)', 'body':
         '**Westside CARES is pleased to offer tax advantages to donors through the new statewide Homeless Contribution Tax Credit (HCTC). Please note that the HCTC replaces our previous tax advantage program, Enterprise Zone.**\n\n**How does the Homeless Contribution Tax Credit work?**  \nAny donor who gives a minimum of $250 in cash/credit card/check or a minimum of $5,000 in stock in a calendar year to Westside CARES through the HCTC is eligible for 25% tax credit on their Colorado State Income Tax. To participate, make your check payable to “Westside CARES” and write “HCTC” in the memo. This program has recently been modified to allow us to use only the last 4 digits of your social security number, which you can send with your donation (or put in the memo field of your check) or call in to 719-389-0759 x 104. Send the check to Westside CARES. We record the donation and then deliver proof of your donation to the state, who will issue you a form for your taxes. ***We will need a valid email to deliver your tax certificate, so please provide that with your donation.*** Come tax time, you take the deduction from the tax you owe on your Colorado Income Tax (25% of your donation). If you itemize for your federal taxes, please consult with your tax advisor about potential impacts of HCTC on your federal taxes. Feel free to contact Kristy Milligan, CEO, at 719.389.0759, if you have questions regarding this valuable benefit.',
         'links': [L('Call Kristy during service hours', 'tel:+17193890759')]},
        {'id': 'ira', 'heading': 'Leverage Your IRA to Support Westside CARES', 'body':
         'If you are 70.5 or older with a traditional (non-Roth) IRA, you may be eligible to decrease your tax burden through a Qualified Charitable Distribution (QCD) to your favorite nonprofit: Westside CARES!',
         'links': [L('Learn more here', '/wp-content/uploads/2017/08/Your-IRA-can-help-Westside-Cares.pdf')]},
        {'id': 'legacy', 'heading': 'Leave a Legacy Through Your Will', 'body':
         'You can make an enduring commitment to compassion and care by making a bequest to Westside CARES in your will. Check with your estate planner to discover how easy it is to remember Westside CARES in your will.\n\nWe appreciate being notified if you choose to make a bequest because we would like to express our appreciation and recognize your generosity during your lifetime. Contact Kristy Milligan, CEO, at 719.389.0759, ext. 101 for more information.',
         'links': [L('Call Kristy during service hours', 'tel:+17193890759')]},
        {'id': 'vehicle', 'heading': 'Donate Your Vehicle', 'body':
         'If you have an old vehicle with gas-guzzling tendencies, mechanical problems, or a low trade-in value, consider [donating it to Westside CARES!](https://www.vehiclesforcharity.org/Donate/WSC.html) See our [frequently asked questions](/wp-content/uploads/2013/11/Car-donation-FAQ.pdf) to see if this option may be right for you!',
         'links': [L('Donate your vehicle to Westside CARES', 'https://www.vehiclesforcharity.org/Donate/WSC.html'), L('Frequently asked questions', '/wp-content/uploads/2013/11/Car-donation-FAQ.pdf')]},
        {'id': 'shop', 'heading': 'Give to Westside CARES While You Shop', 'image': 'kristy-shirt', 'imageAlt': 'Kristy Milligan wearing a “Give a little grace” Westside CARES t-shirt', 'imageUrl': 'https://www.bonfire.com/grace-nd/', 'body':
         'If you purchase t-shirts, sweatshirts, or other accessories from the [Westside CARES shop](https://www.bonfire.com/store/westsidecares/), a portion of your purchase is donated to Westside CARES. And, you’ll be helping spread a message of care, hope, and kindness on the streets – thank you!\n\nYou can also sign up to support Westside CARES every time you shop at King Soopers by visiting the community rewards page at [kingsoopers.com](https://www.kingsoopers.com/o/store-services/community-rewards). Once you choose Westside CARES as the organization you’d like to support, a percentage of every purchase you make at King Soopers/Kroger is automatically donated to Westside CARES.',
         'links': [L('Visit the Westside CARES shop', 'https://www.bonfire.com/store/westsidecares/'), L('Support WSC when you shop King Soopers', 'https://www.kingsoopers.com/o/store-services/community-rewards')]},
    ],
    # footer logos on every old page
    'campaigns': [
        {'name': 'Colorado Gives', 'url': 'https://www.coloradogives.org/organization/Westside-Cares'},
        {'name': 'Give Pikes Peak', 'url': 'https://campaign.givepikespeak.org/nonprofit/westside-cares'},
        {'name': 'Empty Stocking Fund', 'url': 'https://emptystockingfundco.org/westside-cares/'},
    ],
})

write('pages/in-kind.json', {
    'title': 'In-kind support',
    'description': 'Food, toiletry and clothing donations Westside CARES needs, its Amazon wish list, and its seasonal programs.',
    'lede': 'Did you know? Westside CARES receives (and distributes) more than $1 million each year in in-kind support through our special seasonal programs, six pantries, and onsite clothing closet!',
    'sections': [
        {'id': 'food', 'heading': 'Food & Toiletry Donations', 'body':
         'Donations of food and toiletries are always needed and appreciated. Donations may be brought into Westside CARES Mondays – Thursdays 9:30 am-12:30 pm (2808 W. Colorado Avenue). We also have a wish list on Amazon, which you can view [here](https://www.amazon.com/registry/wishlist/1SZXAN2OQT1WZ/).\n\nWestside CARES publishes a weekly most-needed items list on our [Facebook](https://www.facebook.com/westsidecares) and [Instagram](https://www.instagram.com/westsidecares/) sites, but our perennially needed toiletry and food items include:\n\n- diaper/hand wipes\n- bottled water\n- small peanut butter\n- small jam/jelly/fruit spread\n- canned chicken\n- canned stews\n- all sizes of juice and shelf-stable milk\n- canned fruit\n- canned soups of all kinds and sizes\n\nYour toiletry and food donations will be distributed among our six church-based food pantries which work together to make emergency food supplies available to our neighbors in need five days a week, free of charge.',
         'links': [L('Shop our Amazon wish list', 'https://www.amazon.com/registry/wishlist/1SZXAN2OQT1WZ/'), L('See our most needed items Facebook post', 'https://www.facebook.com/westsidecares'), L('See our most needed items Instagram post', 'https://www.instagram.com/westsidecares/')]},
        {'id': 'clothing', 'heading': 'Clothing Donations', 'body':
         'Westside CARES is proud to offer new and gently-used clothing to our neighbors through our onsite clothing closet. Donations may be brought into Westside CARES **Mondays – Thursdays 9:30 am-12:30 pm** (2808 W. Colorado Avenue). Due to our limited space, Westside CARES is unable to accept large donations of clothing or any household items.\n\nWe are always in need of the following items:\n\n- new adult underwear – all genders, all sizes\n- practical adult shoes – all genders, all sizes\n- belts\n- new or gently used men’s jeans/work pants, especially sizes 28w-36w\n- adult t-shirts (especially men’s large and extra-large)\n\nWe encourage you to take large donations to our partner agency, Goodwill, because:\n\n- Goodwill supports the efforts of Westside CARES by providing monthly clothing vouchers to distribute to our neighbors as needed. These vouchers allow our neighbors to access needed clothing items for free. This partnership has been invaluable for Westside CARES and the neighbors we serve.\n- Goodwill has years of experience collecting, cleaning, and sorting used clothing and their outlet stores have ample room for storage and distribution.\n- Proceeds from Goodwill thrift stores help to fund programs that serve neighbors with intellectual and physical challenges, helping them to build skills that enrich their lives and allow for greater independence.\n\nThese are just a few of the reasons that Westside CARES supports Goodwill. By donating to Goodwill and helping to increase their inventory of gently used clothing, our neighbors have access to a greater variety of clothing.',
         'links': []},
        {'id': 'seasonal', 'heading': 'Seasonal Programs', 'body':
         'Westside CARES works directly with our local schools to identify families in need of extra support with back-to-school supplies, Thanksgiving meals, and the holiday season. If you are interested in learning more about these programs and how you can make a difference for a local family, please call Deb Mitguard at (719) 389-0759 x108.',
         'links': [L('Call Deb during service hours', 'tel:+17193890759')]},
    ],
})

write('pages/volunteer.json', {
    'title': 'Volunteer',
    'description': 'Volunteers give thousands of hours a year at Westside CARES. There are no immediate openings; here is how to help now and how to ask about future shifts.',
    'lede': 'Westside CARES appreciates your consideration of sharing the most precious gift of all with our beloved community – your time and talent! Each year, volunteers donate thousands of hours at Westside CARES in areas such as leadership and governance, direct services, the operation of six Food Pantries, a variety of seasonal programs, and more.',
    'status': 'Owing in large part to the long-term dedication of our existing volunteer force, **Westside CARES currently does NOT have immediate volunteer openings**. If you are interested in volunteering, we encourage you to check with Care and Share and your local food pantries directly, or to visit the [“fun, easy ways to make a difference” document](' + FLYER + ') below.\n\nIf you’d like to explore volunteer opportunities in the future, please contact **Deb Mitguard, Director of Volunteer Engagement.**',
    'statusLinks': [L('Email Deb: volunteer inquiry form', '/volunteer/inquiry/'), L('Call Deb during service hours', 'tel:+17193890759')],
    'sections': [
        {'id': 'groups', 'heading': 'Group & Short Term Volunteer Opportunities', 'body':
         'Westside CARES is pleased to offer [several fun, easy ways to make a difference for our neighbors](' + FLYER + '). Our staff are also available to talk to your congregation, small group, or civic group about volunteering at Westside CARES.', 'links': []},
        {'id': 'greatest-need', 'heading': 'Our Greatest Need', 'body':
         'Currently, Westside CARES’ greatest need is volunteers who can commit to a 4 hour shift once a week in our central office. We can offer front-of-house (direct service) opportunities, or back-of-house (operational support) opportunities.', 'links': []},
        {'id': 'drives', 'heading': 'Learn More or Host a Supply Drive', 'body':
         'To learn more about all opportunities, or to get advice and support in conducting a special drive for Westside CARES, please contact Deb.', 'links': [L('Volunteer inquiry form', '/volunteer/inquiry/')]},
        {'id': 'learn', 'heading': 'Learn with us', 'body':
         'Westside CARES loves to learn. We recommend the following books if you’d like to learn more about poverty and homelessness and community:\n\n- [When We Walk By](https://www.penguinrandomhouse.com/books/730751/when-we-walk-by-by-kevin-f-adler-and-donald-w-burnes-with-amanda-banh-and-andrijana-bilbija/)\n- [Poorly Understood](https://www.amazon.com/Poorly-Understood-America-Wrong-Poverty/dp/0190881380)\n- [Poverty, by America](https://www.penguinrandomhouse.com/books/675683/poverty-by-america-by-matthew-desmond/)\n- [Homelessness is a Housing Problem](https://homelessnesshousingproblem.com/)\n- [Golden Gates](https://www.penguinrandomhouse.com/books/585765/golden-gates-by-conor-dougherty/)\n- [Tattoos on the Heart](https://shophomeboy.com/products/tattoos-on-the-heart-100-100)', 'links': []},
    ],
})

write('pages/volunteer-inquiry.json', {
    'title': 'Volunteer Inquiry',
    'description': 'Ask Westside CARES about volunteering in the central office or helping plan the Feast of Saint Arnold.',
    'heading': 'Thank you for your interest in supporting our work!',
    'lede': 'Westside CARES is fortunate to have a robust staff of long-term volunteers, and as a result we don’t have immediate volunteer openings. However, we do have several ways you can support our mission and community listed [here](' + FLYER + ').\n\nAdditionally, Westside CARES is currently seeking volunteers with evening availability to help plan our 2026 Feast of Saint Arnold, a family-friendly beer festival scheduled for June 13, 2026.\n\n**If you can help with the Feast of Saint Arnold, or you’re thinking ahead and would like to volunteer in the central office sometime in the future (when we have openings):** Please fill out the form below and Deb or Kristy will get back to you just as soon as they can – please be patient with our small team!\n\n*Thank you!*',
})

write('pages/about.json', {
    'title': 'All About Westside CARES',
    'navTitle': 'About Us',
    'description': 'Westside CARES is a nonprofit collaboration of 20+ interfaith communities in El Paso County, united in care and compassion for those in need by providing crisis human services.',
    'lede': 'Westside CARES is a nonprofit collaboration of 20+ interfaith communities in El Paso County, united in care and compassion for those in need by providing crisis human services. The only criteria for accessing services is an individual’s or family’s genuine need and their established residence within the agency’s [service area](/about/service-area-hours/). Westside CARES collaborates with agencies throughout the metropolitan area to ensure its neighbors receive adequate crisis intervention services. The goal is an interdependent and complementary network of services between providers.',
    'listIntro': 'We welcome you to learn more about:',
})

write('pages/history.json', {
    'title': 'History',
    'description': 'How west-side churches came together in 1984, after the El Paso County Poor Farm closed, to form Westside CARES.',
    'lede': 'This brief history of Westside CARES was compiled from historical research of the Colorado Genealogical Association, the National Cemetery Registry and El Paso County Parks Department.',
    'body': 'El Paso County has owned the land that is now Bear Creek Park, located at 21st Street and Gold Camp Road, since 1899, which was home to the El Paso County Poor Farm beginning in 1900. The El Paso County Poor Farm was a place for members of society who couldn’t care for themselves. Records show most of its residents lived with mental disability or illness, were senior citizens, or struggled with substance use. It also housed a smallpox hospital until the 1920s and a Pauper’s Cemetery.\n\nThe Poor Farm operated into the 1970s, but in its later years, functioned as a temporary shelter in a partnership with the El Paso County Department of Social Services. It closed its doors in 1984, and was demolished. Its residents were suddenly thrust into the wider community. A number of the churches of the west side of Colorado Springs came together to help these neighbors in need. At the end of this process, right around Thanksgiving, members of the helping churches gathered to give thanks for one another and the opportunity to serve. They gathered at Bethany Lutheran Church with a Thanksgiving worship service, followed by a pie social. The shared work and worship filled a need among those who participated, and they decided to form a more permanent relationship. And Westside CARES was born.\n\nWestside CARES was staffed solely by volunteers in the early years and was housed within the Billie Spielman Center of Pikes Peak Community Action Agency. In 1993, the organization, with two part-time paid staff in addition to the many volunteers, moved into the basement of Bethany Baptist Church where it remained for 20 years. In September of 2013, Westside CARES moved into its current location at 2808 W. Colorado Avenue. Over the years, the volunteer staff has grown to over 400 volunteers, and the paid staff has grown as well. The paid staff now includes a full-time Chief Executive Officer and part-time: Chief Operating Officer, Director of Programs, Director of Advocacy, Director of Housing Navigation, Director of Volunteer Engagement, Housing Navigator, Operations Coordinator, Facilities Manager and three Facilities Coordinators. Despite all of these expansions, our focus has remained on uniting people of faith in service to our neighbors in need.',
    # milestones stated in the text above, for the timeline
    'milestones': [
        {'year': '1899', 'text': 'El Paso County owns the land that is now Bear Creek Park.'},
        {'year': '1900', 'text': 'The El Paso County Poor Farm opens there.'},
        {'year': '1984', 'text': 'The Poor Farm closes. West-side churches come together to help its residents, give thanks at Bethany Lutheran Church with a Thanksgiving service and pie social, and Westside CARES is born.'},
        {'year': '1993', 'text': 'With two part-time paid staff, Westside CARES moves into the basement of Bethany Baptist Church, for 20 years.'},
        {'year': '2013', 'text': 'In September, Westside CARES moves to 2808 W. Colorado Avenue.'},
    ],
})

write('pages/leadership.json', {
    'title': 'Membership & Leadership',
    'description': 'The member faith communities, executive board and staff of Westside CARES.',
    'lede': 'Westside CARES is grateful for the collaborative leadership of our member faith communities, executive board, and staff.',
    'communitiesIntro': 'Westside CARES is driven by the intentions of the faith communities that make up its membership to help our neighbors in need. Westside CARES also receives financial support as well as most of its volunteer support from those faith communities. However, volunteers and donors come from all parts of our community, and we welcome any and all faith communities in the Colorado Springs area to join our mission.',
    # Four old links pointed at another community's site; they are left empty
    # here (docs/inventory.md, "Problems already on the live site").
    'communities': [
        {'name': 'Academy Christian Church', 'url': 'https://www.academychristian.org', 'logo': 'academy-christian'},
        {'name': 'All Souls Unitarian Universalist Church', 'url': 'https://asuuc.net', 'logo': 'all-souls-uu'},
        {'name': 'Bear Creek Christian Church', 'url': '', 'logo': 'bear-creek-christian'},
        {'name': 'Benet Hill Monastery', 'url': 'https://benethillmonastery.org/', 'logo': 'benet-hill-monastery'},
        {'name': 'Broadmoor Community Church', 'url': 'https://www.broadmoorchurch.org', 'logo': 'broadmoor-community'},
        {'name': 'Chapel of Our Saviour', 'url': 'https://www.chapelcos.org', 'logo': 'chapel-of-our-saviour'},
        {'name': 'Christ the King Lutheran Church', 'url': 'https://www.ctkcs.org', 'logo': 'christ-the-king-lutheran'},
        {'name': 'Church in the Wildwood (UCC)', 'url': 'https://www.wildwooducc.org/', 'logo': 'church-in-the-wildwood'},
        {'name': 'Church of Jesus Christ of Latter-Day Saints', 'url': 'https://www.churchofjesuschrist.org/', 'logo': 'latter-day-saints'},
        {'name': 'Community Congregational Church of Manitou Springs', 'url': 'http://www.manitouchurch.org', 'logo': 'community-congregational-manitou'},
        {'name': 'First Congregational United Church of Christ', 'url': 'https://www.fcucc.org', 'logo': 'first-congregational-ucc'},
        {'name': 'First United Methodist Church', 'url': '', 'logo': 'first-united-methodist'},
        {'name': 'Gateway Presbyterian Church', 'url': 'https://gatewaypres.org', 'logo': 'gateway-presbyterian'},
        {'name': 'Grace Lutheran Church', 'url': 'https://gracelutherancos.org', 'logo': 'grace-lutheran'},
        {'name': 'Pikes Peak Metropolitan Community Church', 'url': 'https://www.ppmcc.org', 'logo': 'pikes-peak-mcc'},
        {'name': 'St. Michael’s Episcopal Church', 'url': 'https://www.stmikeschurch.com/', 'logo': 'st-michaels-episcopal'},
        {'name': 'St. Paul Catholic Church', 'url': 'https://www.stpaulcos.org', 'logo': 'st-paul-catholic'},
        {'name': 'Sacred Heart Church', 'url': 'https://www.sacredheartcos.org', 'logo': 'sacred-heart'},
        {'name': 'Holy Rosary Chapel of Cascade', 'url': 'https://www.sacredheartcos.org/holy-rosary-info-page.html', 'logo': 'holy-rosary-cascade'},
        {'name': 'Our Lady of Perpetual Help', 'url': 'https://www.sacredheartcos.org/olph-info-page.html', 'logo': 'our-lady-of-perpetual-help'},
        {'name': 'The Sanctuary Church', 'url': 'https://www.thesanctuarywestside.org', 'logo': 'sanctuary-church'},
        {'name': 'Stratmoor Hills Methodist Church', 'url': 'https://shumchurch.org/', 'logo': 'stratmoor-hills-methodist'},
        {'name': 'Temple Beit Torah', 'url': '', 'logo': 'temple-beit-torah'},
        {'name': 'Unity Spiritual Center in the Rockies', 'url': 'https://unityrockies.org', 'logo': 'unity-spiritual-center'},
        {'name': 'Westside Global Methodist Church', 'url': 'https://w-gmc.com', 'logo': 'westside-global-methodist'},
        {'name': 'Wilson Community Church', 'url': 'https://wilsonumc.org', 'logo': 'wilson-community'},
        {'name': 'Temple Shalom', 'url': '', 'logo': 'temple-shalom'},
    ],
    'boardIntro': 'Westside CARES Executive Board is nominated and affirmed annually by its member faith community, and is responsible for governance of Westside CARES. Its current members are:',
    'board': [
        {'role': 'Chair', 'names': ['Ms. Mary Beth Shively']},
        {'role': 'Immediate Past Chair', 'names': ['Mr. Kevin Sullivan']},
        {'role': 'Secretary', 'names': ['Dr. Donna Randolph']},
        {'role': 'Chair-Elect', 'names': ['Mr. Bjorn Braun']},
        {'role': 'Treasurer', 'names': ['Mr. Terry Martinez']},
        {'role': 'Chief Executive Officer', 'names': ['Ms. Kristy Milligan']},
        {'role': 'Members At-Large', 'names': ['Ms. Rachael Campbell', 'Mr. Anil Dewan', 'Rev. Alycia Erickson', 'Dr. John Shethar', 'Mr. Michael Terry', 'Ms. Barbie Yeomans']},
    ],
    'award': {
        'heading': 'Kristy Milligan, 2025 Cathy O. Robbins Award Recipient',
        'caption': 'Kristy Milligan, Westside CARES’ CEO with Cathy O. Robbins as she receives the 2025 Cathy O. Robbins Award for Excellence in Nonprofit Leadership from the Colorado Springs Leadership Institute (CSLI).',
        'videoNote': 'This video was prepared by CSLI and features members of our team and community. It was presented during the Celebration of Leadership Breakfast held Thursday, October 23, 2025.',
        'video': 'JwDZoU5c4vc',
        'videoTitle': 'Kristy Milligan, 2025 Recipient of CSLI Cathy O. Robbins Award',
        # the quote graphic on the same page
        'quote': 'Like Cathy did for me, I’m inviting YOU into a beloved community in which no one is unworthy or disposable.',
        'quoteBy': 'Remarks by Kristy Milligan, October 23, 2025',
    },
    'staffIntro': 'Westside CARES’ daily operations are facilitated by the following team members:',
    'staff': [
        {'name': 'Dorothy Alvarez', 'role': 'Director of Advocacy', 'photo': 'dorothy-alvarez'},
        {'name': 'Forrest Alvarez', 'role': 'Facilities Coordinator', 'photo': 'forrest-alvarez'},
        {'name': 'Adrian Dixon', 'role': 'Facilities Coordinator', 'photo': 'adrian-dixon'},
        {'name': 'Nikki Flemate', 'role': 'Housing Navigator', 'photo': 'nikki-flemate'},
        {'name': 'Carol Keenan', 'role': 'Director of Programs', 'photo': 'carol-keenan'},
        {'name': 'Sallie Knox Hall', 'role': 'Director of Housing Navigation', 'photo': 'sallie-knox-hall'},
        {'name': 'Kristy Milligan', 'role': 'Chief Executive Officer', 'photo': 'kristy-milligan'},
        {'name': 'Deb Mitguard', 'role': 'Director of Volunteer Engagement', 'photo': 'deb-mitguard'},
        {'name': 'Mike Ojeda', 'role': 'Housing Navigator', 'photo': 'mike-ojeda'},
        {'name': 'Maryann Stadjuhar', 'role': 'Chief Operating Officer', 'photo': 'maryann-stadjuhar'},
        {'name': 'James Stridiron', 'role': 'Facilities Manager', 'photo': 'james-stridiron'},
        {'name': 'Ian Ware', 'role': 'Operations Coordinator', 'photo': 'ian-ware'},
    ],
})

write('pages/reports.json', {
    'title': 'Annual Reports & 990s',
    'description': 'Westside CARES annual reports (2020–2025), Forms 990 and financial reviews.',
    'lede': 'Below are Westside CARES Annual Reports and Forms 990 from recent years.',
    'annualReports': [
        L('2025 Annual Report', '/wp-content/uploads/2026/03/WSC-2025AnnualReport-Flattened2.5.26.pdf'),
        L('2024 Annual Report', '/wp-content/uploads/2025/10/WSC-2024AnnualReport-FINAL1.27.25.pdf'),
        L('2023 Annual Report with Special 40th Anniversary Timeline Insert', '/wp-content/uploads/2024/03/2023-AnnualReportWithTimelineInsert3.18.24.pdf'),
        L('2022 Annual Report', '/wp-content/uploads/2023/03/WSC-2022AnnualReport2.17.23-2-sidedRS.pdf'),
        L('2021 Annual Report', '/wp-content/uploads/2022/04/WSC-2021AnnualReport-2PagesRS.pdf'),
        L('2020 Annual Report', '/wp-content/uploads/2021/03/WSC-2020AnnualReport-2Pages.pdf'),
    ],
    'forms990': [
        L('Westside CARES 990 for 2025', '/wp-content/uploads/2026/11/1547731_WESTSIDE-CARES-INC_2025-PUBLIC-DISCLOSURE-COPY.pdf'),
        L('Westside CARES 990 for 2024', '/wp-content/uploads/2025/06/Westside-CARES-2024-Form-990-_PD_.pdf'),
        L('Westside CARES 990 for 2023', '/wp-content/uploads/2024/10/12729-PDC.pdf'),
        L('Westside CARES Financial Review for 2023', '/wp-content/uploads/2024/09/Westside-Cares-Inc.-2023-Reviewed-Financial-Statements.pdf'),
        L('Westside CARES 990 for 2022', '/wp-content/uploads/2023/10/2022-PIC-COPY.pdf'),
        L('Westside CARES 990 for 2021', '/wp-content/uploads/2022/11/PIC-COPY.pdf'),
        L('Westside CARES Financial Review for 2021', '/wp-content/uploads/2022/11/WestsideCares21-FINAL-Financial-Review.pdf'),
        L('Westside CARES 990 for 2020', '/wp-content/uploads/2021/06/2020_WestSide-Cares-Inc-PIC.pdf'),
    ],
})

write('pages/news-videos.json', {
    'title': 'Newsletters & Videos',
    'description': 'Westside CARES quarterly newsletters (2024–2026), videos about neighbors and volunteers, and social media.',
    'lede': 'Westside CARES is pleased to stay in touch with our beloved community through quarterly newsletters. If you’d like to receive these electronically, you can subscribe, or you can peruse our past newsletters:',
    'signupLabel': 'Sign up for email updates',
    'newsletters': [
        {'year': '2026', 'title': 'October, November, December 2026', 'url': '/wp-content/uploads/2026/10/WSC-Newsletter-October-November-December-2026-3.pdf', 'topics': 'Sacred Companionship and Sharing Gifts, Inspiration, Honors & Memorials, and Get Involved'},
        {'year': '2026', 'title': 'July, August, September 2026', 'url': '/wp-content/uploads/2026/08/WSC-Newsletter-July-August-September-2026-2.pdf', 'topics': 'Looking at Data, Remembering & Honoring, Connecting'},
        {'year': '2026', 'title': 'April, May, June 2026', 'url': '/wp-content/uploads/2026/05/WSC-Newsletter-April-May-June-2026.pdf', 'topics': 'Wiser than Despair, Founders’ Award, Remembering & Honoring, Connecting'},
        {'year': '2026', 'title': 'January, February, March 2026', 'url': '/wp-content/uploads/2026/03/WSC-Newsletter-Jan-Feb-Mar-2026-5.pdf', 'topics': 'Letter from Board Chair, Annual Report, Gifts & Honors, Current Needs'},
        {'year': '2025', 'title': 'October, November, December 2025', 'url': '/wp-content/uploads/2025/10/WSC-Newsletter-October-November-December2025-1.pdf', 'topics': 'Celebrating Carol, Gifts & Honors, Open House Invite, Year-End Philanthropy, and Current Needs'},
        {'year': '2025', 'title': 'July, August, September 2025', 'url': '/wp-content/uploads/2025/07/WSC-Newsletter-July-August-September2025.pdf', 'topics': 'News from Kristy, Gifts & Honors, HCTC, Note from a Neighbor, Feast of St. Arnold, Current Needs'},
        {'year': '2025', 'title': 'April, May, June 2025', 'url': '/wp-content/uploads/2025/05/WSC-Newsletter-April-May-June-2025-1.pdf', 'topics': 'Notes from our Neighbors, Volunteer Reflections, Honoring and Remembering, Impact Opportunities'},
        {'year': '2025', 'title': 'January, February, March 2025', 'url': '/wp-content/uploads/2025/03/WSC-Newsletter-Jan-Feb-Mar-2025-AnnualReport.pdf', 'topics': 'Letter from Board Chair, Annual Report, Gifts & Honors, Current Needs'},
        {'year': '2024', 'title': 'October, November, December 2024', 'url': '/wp-content/uploads/2024/11/WSC-Newsletter-October-Nov-Dec-2024-1.pdf', 'topics': 'Seeing our Neighbors, Photo Shoot, Current Needs and Opportunities'},
        {'year': '2024', 'title': 'July, August, September 2024', 'url': '/wp-content/uploads/2024/09/WSC-Newsletter-July-August-September.pdf', 'topics': 'Relational Abundance, Opportunities to Get Involved'},
        {'year': '2024', 'title': 'April, May, June 2024', 'url': '/wp-content/uploads/2024/06/Newsletter-Template-AprMayJune2024RS.pdf', 'topics': 'Transforming Pain with Love, St Arnold News, Current Needs and Opportunities'},
        {'year': '2024', 'title': 'January, February, March 2024', 'url': '/wp-content/uploads/2024/03/NewsletterWithAnnualReport-TimelineInsertRS.pdf', 'topics': 'Annual Report, Founders’ Award, Updates and Opportunities, Impact Stories'},
    ],
    'videosIntro': 'We also invite you to learn more about our neighbors and volunteers by viewing the videos below:',
    'videos': [
        {'provider': 'youtube', 'id': 'YyRz4D2l6r4', 'title': 'Westside CARES Volunteer Video 2026'},
        {'provider': 'youtube', 'id': 'Ea8hC1P-QpQ', 'title': 'Westside CARES Volunteer Appreciation Video 2022'},
        {'provider': 'youtube', 'id': 'nuN5jHYZRWU', 'title': 'Volunteer Love 2021'},
        {'provider': 'youtube', 'id': 'fbJa-q1mpVA', 'title': 'Why We Love Westside CARES!'},
        {'provider': 'vimeo', 'id': '103474779', 'title': 'Westside CARES Video, “Who We Are” (2014)'},
    ],
    'socialIntro': 'Follow us on social media for real time updates and news about topics important to Westside CARES and our neighbors.',
})

write('pages/events.json', {
    'title': 'Events',
    'description': 'Westside CARES events: the Feast of Saint Arnold, Fountain Creek clean-ups, open houses and more.',
    'lede': 'Westside CARES invites you to participate in the following:',
    'noUpcoming': '',
    'pastIntro': 'Click on an event for links to photos and event details:',
})

write('pages/saint-arnold.json', {
    'title': 'Feast of Saint Arnold',
    'description': 'Westside CARES is the philanthropic partner of the Feast of Saint Arnold, Colorado’s only family-friendly beer festival.',
    'lede': 'Westside CARES is thrilled to be the philanthropic partner of the [Feast of Saint Arnold](https://www.feastofsaintarnold.com/about), Colorado’s only family-friendly beer festival!',
    'body': '**Save the date: the next Feast of Saint Arnold will be held Saturday, June 13, 2026.**\n\nThe 2025 event was held on Saturday, June 14 on the beautiful grounds of Chapel of Our Saviour Episcopal Church.  \n[See photos from the 2025 event here](https://www.facebook.com/media/set/?set=a.1138109598344567&type=3)',
    'sponsorsIntro': 'Westside CARES thanks the generous 2026 Feast of Saint Arnold sponsors!',
    'titleSponsor': {'name': 'Dynamic Family Medicine', 'url': 'https://www.dynamicfamilymed.com/', 'logo': 'fosa-title-sponsor'},
    'sponsorTiers': [
        {'tier': 'Event Sponsors', 'sponsors': [
            L('Red Noland Auto Group', 'https://www.rednoland.com/'), L('Cobb Team (ERA Shields)', 'https://cobbteamcolo.com/about/'),
            L('Hunt Mortgage', 'http://huntmortgage.com'), L('Wakefield Properties', 'https://www.cushmanwakefield.com/en/united-states/offices/colorado-springs'),
            L('Core Title Group', 'https://www.coretitlegroupllc.com/'), L('Benchmark Mortgage', 'https://rickward.benchmark.us/'),
            L('Wells & West General Contractors', 'https://www.wellsandwest.com/'), L('Springs Dentistry', ''),
            L('BennCo Financial Advisors', 'https://www.bennco.com/'), L('Bill’s Plumbing & Drain', 'https://www.billsplumbinganddrainservice.com/'),
            L('Heritage Painting', 'https://www.heritagepaintingcolorado.com/'), L('High Point Networks', 'https://highpointnetworks.com/'),
            L('DALA Financial Services LLC', 'https://www.dalallcfinancial.com/'), L('Carson Group', 'https://www.carsongrouptax.com/'),
            L('SouthState Bank', 'https://www.southstatebank.com/'), L('Eva Hughes', ''),
            L('Space Infrastructure Foundation', 'https://www.spacestandards.org/'), L('Ent Credit Union', 'https://www.ent.com/'),
            L('Men In Kilts Window Cleaning', 'https://www.meninkilts.com/colorado-springs-co/'),
        ]},
        {'tier': 'Platinum', 'sponsors': [
            L('Sullivan & Associates', 'https://www.raymondjames.com/sullivanassociates/'), L('Discover Victor, CO', 'https://victorcolorado.com/'),
            L('Passanante’s Home Food Services', 'https://www.homefoodservices.com/'), L('Colorado Stoneworks Landscaping', 'https://springslandscaping.com/'),
            L('Steve & Carolyn Blazer', ''), L('The Colorado Trust', 'https://www.coloradotrust.org/'),
            L('Stewart Remodeling', 'https://www.stewartremodeling.com/'), L('Colorado Housing and Finance Authority', 'https://www.chfainfo.com/'),
        ]},
        {'tier': 'Gold', 'sponsors': [
            L('Associates in Maxillofacial and Oral Surgery', 'https://www.amoscolorado.com/'), L('Eastern Colorado Bank', 'https://www.yourfriendlybank.com/'),
            L('Westside CARES', ''), L('William & Marcie Miller', ''), L('Bunny Noland', ''),
        ]},
        {'tier': 'Silver', 'sponsors': [L(n, '') for n in ['Imprimis, Inc.', 'Made by Teri LLC', 'Madwoman Marketing', 'Olson Plumbing and Heating', 'Weathercraft', 'Chapel of Our Saviour', 'Life Well Lived Financial Group', 'HVAC Solutions, Inc.', 'Stewart Remodeling', 'Colarelli Construction', 'Core Title Group']]},
        {'tier': 'Bronze', 'sponsors': [L(n, '') for n in ['Advanced Impressions', 'Edd & Penny Bever', 'Taylor Wilson – BennCo']]},
        {'tier': 'In-Kind', 'sponsors': [L(n, '') for n in ['Benn Co Financial Advisors', 'Summit Catering', 'Neon Pig Creative', 'Sign Shop LTD', 'Update Printing', 'CEM TEK']]},
    ],
})

# ------------------------------------------------------------------ events
EVENTS = [
    # /about/events/ "Westside CARES invites you to participate in the following:"
    ('2026-06-13-feast-of-saint-arnold', {
        'title': 'Feast of Saint Arnold', 'start': '2026-06-13T12:00:00-06:00', 'end': '2026-06-13T16:30:00-06:00',
        'location': '', 'summary': 'Colorado’s only family-friendly beer festival, with Westside CARES as its philanthropic partner.',
        'image': 'fosa-2026-logo', 'imageAlt': 'Feast of Saint Arnold XIV 2026 logo',
        'links': [L('Event page', '/about/events/saint-arnold/'), L('FOSA website', 'https://www.feastofsaintarnold.com'), L('Get tickets', 'https://www.eventbrite.com/e/feast-of-saint-arnold-xiv-family-friendly-summer-fest-tickets-1982718946743')],
        'recap': '', 'photos': '',
    }),
    ('2026-05-31-creek-clean-up', {
        'title': 'Creek Clean Up', 'start': '2026-05-31T09:00:00-06:00', 'end': '2026-05-31T12:00:00-06:00',
        'location': 'Vermijo Park', 'summary': 'Fountain Creek Clean-Up. Clean-up supplies and refreshments will be provided.',
        'image': 'creek-cleanup-2026', 'imageAlt': 'Flyer: Westside CARES is pleased to invite you to join and represent us at the Fountain Creek Clean-Up, Sunday, May 31, 2026, 9am-noon, meet at Vermijo Park',
        'links': [L('Learn more', 'https://www.facebook.com/events/1258089259841054')],
        'recap': '', 'photos': '',
    }),
    # "Past Events" accordion on /about/events/
    ('2025-06-14-feast-of-saint-arnold', {'title': '2025 Feast of Saint Arnold', 'start': '2025-06-14T12:00:00-06:00', 'recap': 'The 2025 Feast of Saint Arnold was a sunny day of fun!', 'photos': 'https://www.facebook.com/media/set/?set=a.1138109598344567&type=3'}),
    ('2024-06-15-feast-of-saint-arnold', {'title': '2024 Feast of Saint Arnold', 'start': '2024-06-15T12:00:00-06:00', 'recap': 'The 2024 Feast of Saint Arnold was a tremendous success, resulting in $45,000 to Westside CARES.', 'photos': 'https://www.facebook.com/media/set/?set=a.870351581787038&type=3'}),
    ('2023-06-17-feast-of-saint-arnold', {'title': '2023 Feast of Saint Arnold', 'start': '2023-06-17T12:00:00-06:00', 'recap': 'Even rain couldn’t dampen the spirits at the 2023 Feast of Saint Arnold.', 'photos': 'https://www.facebook.com/media/set/?set=a.655418366613695&type=3'}),
    ('2022-10-01-october-creek-clean-up', {'title': '2022 October Creek Clean-up', 'start': '2022-10-01T09:00:00-06:00', 'recap': 'Our October 2022 Creek Clean-up was good, clean fun – and we got some great photos at the event.', 'photos': 'https://www.facebook.com/media/set/?set=a.5833632999980748&type=3'}),
    ('2022-06-18-feast-of-saint-arnold', {'title': '2022 Feast of St. Arnold', 'start': '2022-06-18T12:00:00-06:00', 'recap': 'It was all sunshine and smiles at our 2022 Feast of Saint Arnold event.', 'photos': 'https://www.facebook.com/media/set/?set=a.5517751634902221&type=3'}),
    ('2022-04-01-april-clean-up', {'title': '2022 April Clean-up', 'start': '2022-04-01T09:00:00-06:00', 'recap': 'We had exceptional turnout for our April 2022 clean-up.', 'photos': 'https://www.facebook.com/media/set/?set=a.5388738087803577&type=3'}),
    ('2021-10-01-october-clean-up', {'title': '2021 October Clean-up', 'start': '2021-10-01T09:00:00-06:00', 'recap': 'Our October 2021 Clean-up event was good clean fun!', 'photos': 'https://www.facebook.com/media/set/?vanity=westsidecares&set=a.4704085946268798'}),
    ('2021-06-01-feast-of-saint-arnold', {'title': '2021 Feast of St. Arnold', 'start': '2021-06-01T12:00:00-06:00', 'recap': 'The 2021 Feast of Saint Arnold was a record-breaking event in all ways!', 'photos': 'https://www.facebook.com/media/set/?vanity=westsidecares&set=a.4550474474963280'}),
    ('2020-06-01-feast-of-saint-arnold', {'title': '2020 Feast of St. Arnold', 'start': '2020-06-01T12:00:00-06:00', 'recap': 'Feast of Saint Arnold 2020 was postponed, but the Pilgrimage of Pints provided excellent engagement opportunities for the community – and it had quite the impact.', 'photos': ''}),
    ('2019-12-01-open-house', {'title': '2019 Open House', 'start': '2019-12-01T12:00:00-06:00', 'recap': 'Browse photos from our 2019 Open House.', 'photos': 'https://www.facebook.com/pg/westsidecares/photos/?tab=album&album_id=2791907727486639'}),
    ('2019-06-01-feast-of-saint-arnold', {'title': '2019 Feast of St. Arnold', 'start': '2019-06-01T12:00:00-06:00', 'recap': 'Check out photos from the 2019 Feast of Saint Arnold and see our [2019 Impact Report](/wp-content/uploads/2019/04/FOSA-2019-Impact-Report.pdf).', 'photos': 'https://www.facebook.com/pg/westsidecares/photos/?tab=album&album_id=2479243432086405'}),
    ('2019-04-01-volunteer-appreciation', {'title': '2019 Volunteer Appreciation Event', 'start': '2019-04-01T12:00:00-06:00', 'recap': 'See photos from Westside CARES’ 2019 Volunteer Appreciation Event.', 'photos': 'https://www.facebook.com/pg/westsidecares/photos/?tab=album&album_id=2363080567036026'}),
    ('2018-11-21-thanksgiving-eve-service', {'title': '2018 Thanksgiving Eve Service & Pie Social', 'start': '2018-11-21T18:00:00-07:00', 'recap': 'Browse photos from the 2018 Thanksgiving Eve Service and Pie Social.', 'photos': 'https://www.facebook.com/pg/westsidecares/photos/?tab=album&album_id=2172676289409789'}),
    ('2018-11-01-open-house', {'title': '2018 Open House', 'start': '2018-11-01T12:00:00-06:00', 'recap': 'Check out the photos from our 2018 Holiday Open House.', 'photos': 'https://www.facebook.com/pg/westsidecares/photos/?tab=album&album_id=2168821393128612'}),
    ('2018-06-01-feast-of-saint-arnold', {'title': '2018 Feast of St. Arnold', 'start': '2018-06-01T12:00:00-06:00', 'recap': 'Browse photos from the 2018 Feast of Saint Arnold and check out our [2018 Feast of Saint Arnold Impact Report](/wp-content/uploads/2018/08/Impact-Report-FOSA-WSC-2018.pdf)!', 'photos': 'https://www.facebook.com/pg/westsidecares/photos/?tab=album&album_id=1960499627294124'}),
    ('2018-04-01-volunteer-appreciation', {'title': '2018 Volunteer Appreciation Event', 'start': '2018-04-01T12:00:00-06:00', 'recap': 'View the photos from our 2018 Annual Volunteer Appreciation Banquet.', 'photos': 'https://www.facebook.com/pg/westsidecares/photos/?tab=album&album_id=1857587670918654'}),
    ('2017-10-01-open-house', {'title': '2017 Open House', 'start': '2017-10-01T12:00:00-06:00', 'recap': 'Check out photos from our 2017 Fall Open House.', 'photos': 'https://www.facebook.com/pg/westsidecares/photos/?tab=album&album_id=1716411968369559'}),
]
os.makedirs(os.path.join(C, 'events'), exist_ok=True)
for slug, e in EVENTS:
    fm = {'title': e['title'], 'start': e['start']}
    if e.get('end'):
        fm['end'] = e['end']
    for k in ('location', 'summary', 'image', 'imageAlt'):
        if e.get(k):
            fm[k] = e[k]
    fm['links'] = e.get('links', [])
    fm['recap'] = e.get('recap', '')
    fm['photos'] = e.get('photos', '')
    # Past-event dates other than the two 2026 events are approximate: the
    # old page gave the year (and season) only. dateIsApproximate hides the day.
    fm['approximateDate'] = slug not in ('2026-06-13-feast-of-saint-arnold', '2026-05-31-creek-clean-up', '2025-06-14-feast-of-saint-arnold')
    with open(os.path.join(C, 'events', slug + '.md'), 'w', encoding='utf-8') as f:
        f.write('---\n')
        for k, v in fm.items():
            f.write('%s: %s\n' % (k, json.dumps(v, ensure_ascii=False)))
        f.write('---\n')
print('ok')
