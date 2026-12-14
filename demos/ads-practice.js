// Practice only, for the standalone Rosa debrief. The sprint uses a separate assessment bank.
// Each answer index is zero-based.
window.AdsQuestions = {
  open: [
    {
      q: 'A laundromat owner says, “I have new machines and a little money for ads.” How do you start?',
      o: [
        'Thanks for calling. What would you like the new machines to change for your business?',
        'Thanks for the call. Have you looked at what nearby laundromats spend on search?',
        'Thanks for getting in touch. What features should we highlight in your first ad?'
      ],
      a: 0,
      why: 'First find out whether the owner wants more customers, larger loads or a different outcome.'
    },
    {
      q: 'A food truck operator asks about ads for festival season. What’s your first question?',
      o: [
        'Thanks for making time. How many festivals are on your calendar?',
        'Thanks for asking. Have you tried ads around the festival grounds?',
        'Thanks for the call. What would make this season a success for you?'
      ],
      a: 2,
      why: 'The operator might want event contracts or more orders at each stop, and those goals call for different plans.'
    },
    {
      q: 'A tutoring center asks for “something to get our name out there” before school starts. How do you open?',
      o: [
        'Thanks for reaching out. Which grades do your tutors currently teach?',
        'Thanks for the call. What would you like families to do once they hear about you?',
        'Thanks for asking. Can I explain how search ads could put you in front of parents?'
      ],
      a: 1,
      why: 'Asking what families should do turns a broad visibility request into a goal you can measure.'
    },
    {
      q: 'A home inspector says, “My competitors are all running ads now.” What would you ask first?',
      o: [
        'Glad you called. What work would you like to book next month?',
        'Glad you called. Which inspection ads have caught your attention lately?',
        'Glad you called. How much could you spend to compete with those ads each week?'
      ],
      a: 0,
      why: 'Start with the inspector’s own priorities before deciding whether a competitor’s approach makes sense.'
    }
  ],

  channel: [
    {
      q: 'A dance school fills classes at open houses. Which question helps you learn how new families discover those events?',
      o: [
        'Which sample class usually attracts the biggest crowd at an open house?',
        'How many families enroll on the day of the event rather than later?',
        'How did the last few families first hear about the open house?'
      ],
      a: 2,
      why: 'The event is where families enroll, so trace the earlier invitation, listing or recommendation that brought them in.'
    },
    {
      q: 'A ranch takes guest reservations over the phone. How would you explore the source of those bookings?',
      o: [
        'What do guests say led them to your ranch before they called?',
        'How far in advance do guests usually call to reserve a stay?',
        'How often do guests ask about dates before making a reservation?'
      ],
      a: 0,
      why: 'The path to the ranch may start with a travel article, a search or a recommendation long before the call.'
    },
    {
      q: 'An auto detailer says, “Customers message us photos of their cars.” What would reveal where those leads originate?',
      o: [
        'How often can you quote the job from the photos alone?',
        'How did those customers come across the business before sending a photo?',
        'Which messaging service do most customers use to send the photos?'
      ],
      a: 1,
      why: 'The first encounter with the business explains how people found it, even when every inquiry arrives by message.'
    },
    {
      q: 'A craft fair organizer gets vendor applications through a form. How would you discover what attracts new vendors?',
      o: [
        'Which sections of the application take new vendors the longest to finish?',
        'How many of last year’s exhibitors have already submitted an application?',
        'Where did first-time applicants see or hear about the fair?'
      ],
      a: 2,
      why: 'Asking new applicants how they learned about the event distinguishes outreach channels from the application process.'
    }
  ],

  tracking: [
    {
      q: 'A vet wants new patients, but the appointment calendar also includes routine checkups. What should you check?',
      o: [
        'Can we count every appointment made on days when search ads are running?',
        'Can we identify first visits in the calendar and link them to the original ad inquiry?',
        'Can we measure how many people visit the clinic’s new patient page?'
      ],
      a: 1,
      why: 'Separating first visits from repeat visits and recording the source lets you count new patients from ads.'
    },
    {
      q: 'An escape room sells private events by phone after people download a brochure. How would you track paid events from ads?',
      o: [
        'Count brochure downloads from ads as event sales and compare the totals weekly.',
        'Compare the number of ad clicks with the total number of parties held that week.',
        'Link each ad inquiry to the booking record and check whether a deposit arrived.'
      ],
      a: 2,
      why: 'Following the inquiry through to a deposit distinguishes someone browsing options from a paying event customer.'
    },
    {
      q: 'A charity run gets ads and newsletter traffic on the same sign-up page. How can the organizer identify runners from ads?',
      o: [
        'Keep each visit’s source through registration and test a completed ad sign-up.',
        'Count clicks on the ad and subtract visits that left the registration page early.',
        'Compare total registrations on the day the ad and newsletter went out.'
      ],
      a: 0,
      why: 'Testing a completed registration confirms that the source follows the runner all the way to sign-up.'
    },
    {
      q: 'A dry cleaner promotes an in-store offer through flyers and search ads. Which setup can separate the redemptions?',
      o: [
        'Print the same code everywhere and compare weekly redemptions with last month.',
        'Give each channel its own code and check that staff record the code at purchase.',
        'Count clicks on the online coupon and compare them with the number of flyers sent.'
      ],
      a: 1,
      why: 'Separate codes recorded at checkout let the owner distinguish redemptions linked to each offer.'
    }
  ],

  plan: [
    {
      q: 'A woodworker has six seats left in a Saturday carving class. Which small campaign would best test demand?',
      o: [
        'Promote the full workshop calendar locally and count views of the class schedule.',
        'Run ads for handmade gifts and measure visits to the woodworking studio’s site.',
        'Test local carving class searches this week and count paid Saturday seats from ads.'
      ],
      a: 2,
      why: 'A short local test with paid seats as the measure directly addresses the open spots in this class.'
    },
    {
      q: 'An energy auditor can take on five more home visits this month in one county. Which pilot fits?',
      o: [
        'Try county searches for home energy audits for a week and track visits booked from ads.',
        'Try statewide energy audit searches for a week and track calls from interested homeowners.',
        'Try county searches for lower energy bills and count downloads of the savings guide.'
      ],
      a: 0,
      why: 'A local test aimed at audit bookings respects both the service boundary and the auditor’s limited capacity.'
    },
    {
      q: 'A private chef wants more dinner parties for groups of eight or more. What is a sensible first test?',
      o: [
        'Run general recipe ads for ten days and measure visits to the sample menu.',
        'Test private dinner searches for ten days and track leads for groups of eight or more.',
        'Try ads for personal meal prep for ten days and count all inquiries about the chef’s services.'
      ],
      a: 1,
      why: 'Counting inquiries that meet the group size requirement shows whether the test attracts the right dinner parties.'
    },
    {
      q: 'A mini golf course wants birthday packages booked before summer. Which test should you recommend?',
      o: [
        'Try local birthday venue searches for 14 days and track party reservations from ads.',
        'Try local mini golf searches for 14 days and count all tickets bought through the site.',
        'Run local family outing ads for 14 days and track clicks to the party menu.'
      ],
      a: 0,
      why: 'The owner wants party reservations, so focus the searches and the measure on birthday bookings.'
    }
  ],

  concern: [
    {
      q: 'A recording studio owner says, “People reserved time and never showed up.” How would you respond?',
      o: [
        'That’s frustrating. Could a lower price per reservation make up for those empty slots?',
        'That’s lost studio time. When do you log attendance? Let’s count sessions people keep.',
        'I understand. Could we compare weekly reservation totals with last year’s numbers?'
      ],
      a: 1,
      why: 'A record of attended sessions addresses the owner’s concern that reservations alone overstate actual business.'
    },
    {
      q: '“I paid for calls from people who wanted free advice,” says a computer repair owner. How do you reply?',
      o: [
        'I hear you. Which repairs are worth taking? Let’s count paid jobs from those calls.',
        'I understand. Would a credit on the first month make the cost easier to manage?',
        'That sounds frustrating. Can we review the average cost of a phone call each week?'
      ],
      a: 0,
      why: 'Checking how many calls become paid repairs shows whether the campaign is bringing the shop useful work.'
    },
    {
      q: 'A translator says, “The last ads brought tiny jobs when I need large contracts.” Which response addresses the concern?',
      o: [
        'I hear you. Would it help if we spent less and tracked cost per inquiry each week?',
        'That’s frustrating. Could we offer a trial rate and compare the number of requests?',
        'That’s a poor fit. What size contract do you need? Let’s track leads above that mark.'
      ],
      a: 2,
      why: 'An agreed minimum contract size makes it possible to measure the leads the translator can use.'
    },
    {
      q: 'A sewing instructor says, “Tracking ads took more time than teaching.” What would you say?',
      o: [
        'That’s a lot to manage. Would a campaign credit help cover some of that time?',
        'I hear you. Would a ten-minute check of paid class sign-ups each Friday fit?',
        'I understand. Should I send a daily breakdown of which search terms earned clicks?'
      ],
      a: 1,
      why: 'A short review of one business outcome respects the instructor’s time and keeps the test measurable.'
    }
  ],

  close: [
    {
      q: 'A framing shop wants to compare custom framing margins before choosing a budget. How do you close?',
      o: [
        'I’ll email the options on March 4. Can you let me know after you review the margins?',
        'Could you check your margins and pick a time for us to compare the budgets next month?',
        'Can we meet March 6 at 3? Bring your margin figures and I’ll bring two budget options.'
      ],
      a: 2,
      why: 'A specific meeting and a clear task for each person turn a budget discussion into an agreed follow-up.'
    },
    {
      q: 'An orchard needs its harvest date before it can advertise apple picking. What next step would you propose?',
      o: [
        'Can you confirm the dates on August 12 so we can review my draft calendar on August 13?',
        'I’ll send my calendar on August 12. Can you get back to me when the harvest is closer?',
        'Would you check the harvest dates with the crew and let me know when we should meet?'
      ],
      a: 0,
      why: 'Two dates make clear when the orchard will confirm availability and when both sides can review the calendar.'
    },
    {
      q: 'An independent theater needs its director to approve the wording before launch. Which close secures a review?',
      o: [
        'Can you send the copy to your director when I deliver it on June 2 and keep me posted?',
        'I’ll draft the wording by June 2. Can you bring the director to a review June 3 at 11?',
        'Can you check when your director is free and call me to arrange a review of the copy?'
      ],
      a: 1,
      why: 'The seller owns the draft and the theater brings the decision maker to a scheduled review.'
    },
    {
      q: 'A surf school wants to check instructor availability before booking a pilot. What would you agree on?',
      o: [
        'I’ll send a pilot outline May 1. Could you flag any conflicts once you have the schedule?',
        'Will you check instructor schedules and get back to me with a few possible launch days?',
        'Can we meet May 2 at 9? Bring your staffing calendar and I’ll bring a pilot schedule.'
      ],
      a: 2,
      why: 'A scheduled discussion gives both sides a clear role in checking whether the pilot can run.'
    }
  ]
};
