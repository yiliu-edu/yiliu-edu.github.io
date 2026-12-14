// Shared practice and assessment items. Each answer index is zero-based.
// Keep keys and item order stable so saved attempts still refer to the same cases.
window.AdsQuestions = {
  open: [
    {
      q: 'A groomer starts the call with “I have five minutes. What can you do for me?” How do you open?',
      o: [
        'Thanks for the time. How far do most pet owners travel to see you?',
        'Thanks for fitting me in. What would you most like to change about your bookings?',
        'Thanks for taking the call. Can I show you how local search could fill your calendar?'
      ],
      a: 1,
      why: 'A question about bookings lets the owner name the goal before you assume the shop needs more clients.'
    },
    {
      q: 'A printer says, “My partner thinks we need ads before graduation season.” What do you ask first?',
      o: [
        'Thanks for meeting. Which local schools do you already work with?',
        'Thanks for calling. What budget did your partner have in mind for graduation ads?',
        'Thanks for making time. What would a good season look like for the shop?'
      ],
      a: 2,
      why: 'The owner may want larger orders or a different mix of jobs, so find out what success means first.'
    },
    {
      q: 'A moving company asks about promoting its second truck. What is your first reply?',
      o: [
        'Thanks for reaching out. What kinds of moves would you like that truck to take on?',
        'Thanks for asking. Shall we compare what nearby movers spend on search?',
        'Thanks for the call. How many miles can the new truck cover in a day?'
      ],
      a: 0,
      why: 'Once you know what work the owner wants for the truck, you can narrow the audience for the campaign.'
    },
    {
      q: '“Someone told me I should get more website visitors,” says a music teacher. How do you start?',
      o: [
        'Thanks for sharing that. How many people visit your lesson page each month?',
        'Thanks for the context. What would you like visitors to do next?',
        'Thanks for asking. Have you considered ads for beginner lessons near you?'
      ],
      a: 1,
      why: 'An increase in visits is only useful if it serves an outcome such as more trial lessons or recital sign-ups.'
    }
  ],

  channel: [
    {
      q: 'A bike shop wants more tune-ups. Customers book at the counter. How do you find out what brings them in?',
      o: [
        'How did the last few new riders first hear about the shop?',
        'When new riders arrive, who helps them pick a service package?',
        'How many of those walk-ins book another tune-up before leaving?'
      ],
      a: 0,
      why: 'An in-person booking tells you where the sale happened, while asking about first contact identifies the source.'
    },
    {
      q: 'A wedding venue says, “Couples always email us.” What question uncovers how they discovered the venue?',
      o: [
        'Which questions do couples usually include in that first email?',
        'Before they emailed, where did those couples first see your venue?',
        'How many inquiries come through a form instead of your email address?'
      ],
      a: 1,
      why: 'Email is the contact method, and a source such as a referral or search may have led the couple there.'
    },
    {
      q: 'A climbing gym sells most day passes on its website. You want to understand how first-time visitors arrive. Ask what?',
      o: [
        'How many guests buy a pass on a phone rather than a laptop?',
        'Which part of the booking page do most guests leave without paying?',
        'Where did new guests hear about the gym before they booked?'
      ],
      a: 2,
      why: 'The first source of interest can reveal whether new guests come through search, social posts or friends.'
    },
    {
      q: 'A bookkeeper says, “Most of my calls come in at tax time.” What would tell you where new callers come from?',
      o: [
        'What do first-time callers say led them to choose your firm?',
        'What time of day is the phone busiest during tax season?',
        'Which of your services do first-time callers ask about most?'
      ],
      a: 0,
      why: 'Ask what led clients to the firm to distinguish personal recommendations from searches or directory listings.'
    }
  ],

  tracking: [
    {
      q: 'A roofer gets calls from ads and yard signs on the same number. How can you tell which calls came from ads?',
      o: [
        'Compare the total number of calls with last month’s call volume.',
        'Count each click on the contact page as a completed call.',
        'Set up call tracking for ads and place a test call to verify the source.'
      ],
      a: 2,
      why: 'Testing call tracking before launch verifies that an ad-driven call can be distinguished from a yard-sign inquiry.'
    },
    {
      q: 'A cooking school wants paid enrollments. The site counts visits to its payment page. What should you verify?',
      o: [
        'Can we tie each confirmed payment back to its source and test the checkout?',
        'Can we track which class pages get the most clicks before checkout?',
        'Can we report the total number of visits to the payment page each week?'
      ],
      a: 0,
      why: 'A visit to checkout can end without a sale, so test that a completed enrollment is recorded with its source.'
    },
    {
      q: 'A landscaper books site visits after receiving web forms. Which question tests whether ads lead to actual visits?',
      o: [
        'Can you see how often a visitor starts the estimate form?',
        'Can you link each booked visit to the source of its inquiry?',
        'Can you count how many estimate forms arrive during the ad campaign?'
      ],
      a: 1,
      why: 'Linking the booking to the inquiry and its source shows which ad leads became scheduled visits.'
    },
    {
      q: 'A pottery studio uses a separate booking site for workshops. How would you check that a search ad led to a reservation?',
      o: [
        'Count all workshop reservations on days when the ads run.',
        'Record each click from the studio website to the booking site as a reservation.',
        'Make a test booking and look for the ad source on the reservation.'
      ],
      a: 2,
      why: 'A test booking shows whether the ad source survives the handoff and gets attached to a completed reservation.'
    }
  ],

  plan: [
    {
      q: 'A car wash has empty weekday mornings and full weekends. It can afford a two-week test. What do you propose?',
      o: [
        'Test local morning searches and track weekday morning bookings from ads.',
        'Run local search ads all week and compare total site visits with the previous two weeks.',
        'Focus ads on the busiest weekend hours and track the cost per completed wash.'
      ],
      a: 0,
      why: 'The owner needs weekday morning bookings, so both the offer and the measure should target that gap.'
    },
    {
      q: 'A tailor wants more bridal alterations and has a limited budget. Which pilot would give the clearest evidence?',
      o: [
        'Test local searches for tailoring and count all calls coming into the shop.',
        'Test bridal searches across the state and compare website visits by city.',
        'Test local bridal searches for 14 days and track fittings booked from ads.'
      ],
      a: 2,
      why: 'A narrow local test ties spending to the bridal appointments the tailor wants to grow.'
    },
    {
      q: 'A kayak outfitter wants more private group rentals. Which starting plan would tell you if ads help?',
      o: [
        'Test local outdoor activity searches and track visits to the group pricing page.',
        'Test group kayak rental searches for two weeks and count group deposits from ads.',
        'Test searches for all kayak rentals and track the total value of individual bookings.'
      ],
      a: 1,
      why: 'A deposit tied to an ad gives clearer evidence of a group rental than a pricing-page visit.'
    },
    {
      q: 'A pet supply store ships only within the city and wants new subscriptions for cat food. Which test fits?',
      o: [
        'Try citywide pet food ads for a month and count visits to the subscriptions page.',
        'Try local cat food delivery searches for two weeks and track new paid subscriptions.',
        'Try regional subscription ads for two weeks and track sign-ups across the region.'
      ],
      a: 1,
      why: 'The local test respects the delivery area and measures the new subscriptions the business can fulfill.'
    }
  ],

  concern: [
    {
      q: 'A locksmith says, “Last time we paid for calls outside our service area.” Which reply addresses that risk?',
      o: [
        'That’s frustrating. Would a launch credit help while we rebuild the campaign?',
        'I understand. Should we lower the bid and check the average cost per click?',
        'That’s frustrating. Which areas count? Let’s track cost per local job.'
      ],
      a: 2,
      why: 'Defining the service area and counting local jobs addresses wasted calls directly.'
    },
    {
      q: '“I spent evenings chasing quotes that went nowhere,” says a painter. How do you respond?',
      o: [
        'That’s tough. Which quotes are worth chasing? Let’s count those.',
        'I can see why. Would a smaller daily budget make the first week easier?',
        'I hear you. How about a weekly report on how many forms people submit?'
      ],
      a: 0,
      why: 'Agreeing on what qualifies a quote lets the owner judge whether the leads are worth pursuing.'
    },
    {
      q: 'A meal delivery owner says, “We got lots of new orders, but everyone canceled after the trial.” Your reply?',
      o: [
        'I hear you. Would a discount on the first campaign cover the trial costs?',
        'That’s a real cost. When do customers renew? Let’s count paid renewals from ads.',
        'I understand. Could we compare the cost per trial order with your last campaign?'
      ],
      a: 1,
      why: 'The owner is worried about retention, so track how many customers stay beyond the trial.'
    },
    {
      q: 'A photographer says, “I paid for traffic last year and still had empty weekends.” Which response helps?',
      o: [
        'That’s discouraging. How about checking the price per visitor every Friday?',
        'I get it. Would a smaller package help you feel better about another campaign?',
        'I hear you. Which dates need filling? Let’s count ad bookings on those days.'
      ],
      a: 2,
      why: 'The right measure connects ads to appointments on the dates the photographer wants to fill.'
    }
  ],

  close: [
    {
      q: 'A hotel owner needs to check available rooms before a midweek pilot. How do you secure a useful next step?',
      o: [
        'Can you send availability by June 3 so we can review my test plan together on June 5?',
        'I’ll send a sample plan on June 3. Could you get back to me once you know your room count?',
        'Could we stay in touch about midweek rates while you check which rooms are available?'
      ],
      a: 0,
      why: 'Both parties know what to prepare and when they will review the plan together.'
    },
    {
      q: 'A dog trainer wants a partner’s input before deciding. What close would give everyone a concrete next step?',
      o: [
        'I’ll send the outline on May 6. Could you pass it to your partner when you get a chance?',
        'Can you invite your partner for May 9 at noon? I’ll bring two options.',
        'Would you ask your partner to review the options and let me know when you’re both free?'
      ],
      a: 1,
      why: 'A proposed meeting time and clear roles make it easy for both decision makers to participate.'
    },
    {
      q: 'A language school wants to review lead quality after a trial ends July 14. How do you close?',
      o: [
        'I’ll email a report on July 15 and you can flag anything that looks unusual.',
        'Can we compare lead quality after the trial, once you have checked the inquiry log?',
        'Can we meet July 16 at 10? Bring your enrollment log and I’ll bring my report.'
      ],
      a: 2,
      why: 'A joint review with a date and two named inputs lets both sides compare ad inquiries with enrollments.'
    },
    {
      q: 'A bike tour operator wants to test call tracking before spending anything. Which close confirms the next action?',
      o: [
        'Can you take a test call on April 8 at 2? I’ll place it and we’ll check the log together.',
        'I’ll send the setup guide on April 8 and you can tell me when everything looks right.',
        'Can you let me know once the phone is ready so that we can arrange a test call?'
      ],
      a: 0,
      why: 'The seller and operator agree on a time and a way to verify tracking before the campaign starts.'
    }
  ],

  auction: [
    {
      q: 'A carpet cleaner raised the bid but still appears below a rival. What could explain the result?',
      o: [
        'A larger daily budget gives the rival a higher position on each search.',
        'A more relevant ad and useful page can offset a lower bid.',
        'An older account gets priority when two companies bid on the same search.'
      ],
      a: 1,
      why: 'The auction weighs ad quality and relevance alongside the bid, so raising a bid alone cannot guarantee first place.'
    },
    {
      q: 'A shoe repair shop now ranks higher after rewriting ads, with the bid unchanged. What do you explain?',
      o: [
        'The revised ad may match searches better, helping its position at the same bid.',
        'The new wording temporarily resets the auction and moves the ad above older ads.',
        'The unchanged bid means a competitor must have reduced spending on repairs.'
      ],
      a: 0,
      why: 'A better match between the ad and the search can improve the quality part of the auction.'
    },
    {
      q: 'A tour guide asks whether doubling the bid guarantees first position for “walking tours.” Your answer?',
      o: [
        'It should guarantee first position while you have enough daily budget left.',
        'It should guarantee first position if you use an exact match for that search.',
        'It can help, but the auction also weighs how useful and relevant the ad is.'
      ],
      a: 2,
      why: 'A bid is one input to ad position, and neither budget nor match type guarantees a top spot.'
    },
    {
      q: 'Two window installers bid the same amount on a search. Why might one show higher?',
      o: [
        'The installer running more campaigns gets preference when the bids match.',
        'A closer match to the search and a more useful page can improve position.',
        'The installer with the larger monthly spending limit wins a tie on bids.'
      ],
      a: 1,
      why: 'Even at equal bids, ad quality and relevance can differ for the same search.'
    }
  ],

  match: [
    {
      q: 'A piano mover pays for searches for “piano lessons.” It wants to keep “move my piano.” What should change?',
      o: [
        'Lower the bid on every search containing the word “piano.”',
        'Add “piano” as a negative keyword for the moving campaign.',
        'Add “lessons” as a negative keyword for moving ads.'
      ],
      a: 2,
      why: 'Excluding “lessons” removes the unwanted intent while keeping searches for piano moves eligible.'
    },
    {
      q: 'A shop sells new cameras only. It pays for “used cameras” searches and wants to keep new-camera traffic. What helps?',
      o: [
        'Add “used” as a negative keyword for this campaign.',
        'Lower the daily budget for all camera searches.',
        'Add “cameras” as a negative keyword for this campaign.'
      ],
      a: 0,
      why: 'A negative keyword for “used” targets the unwanted searches without blocking the product itself.'
    },
    {
      q: 'A pool builder gets clicks on “pool cleaning” but only builds new pools. How do you protect relevant traffic?',
      o: [
        'Reduce the bid on all searches that contain “pool.”',
        'Add “cleaning” as a negative keyword in the building campaign.',
        'Add “pool” as a negative keyword in the building campaign.'
      ],
      a: 1,
      why: 'Blocking “cleaning” filters a service the builder does not offer while preserving new pool searches.'
    },
    {
      q: 'A shop repairs watches but never sells parts. Which change filters “watch parts” clicks while keeping repair searches?',
      o: [
        'Exclude “parts” with a negative keyword.',
        'Use a lower bid whenever a query mentions watches.',
        'Add “watch” as a negative keyword for the repair ads.'
      ],
      a: 0,
      why: 'A negative keyword for “parts” excludes the unwanted product search and leaves watch repair queries eligible.'
    }
  ],

  quality: [
    {
      q: 'A yoga ad promises a beginner class, but visitors land on a teacher directory. Which change best delivers on the ad?',
      o: [
        'Add beginner class times to the ad and keep the directory link.',
        'Link the ad to a beginner schedule with a clear booking option.',
        'Raise the bid on beginner searches and keep the directory link.'
      ],
      a: 1,
      why: 'A landing page that delivers the promised schedule and action gives visitors a useful next step.'
    },
    {
      q: 'A café advertises a lunch menu. The ad gets clicks, but it opens a page about the owners. What should you test first?',
      o: [
        'Rewrite the ad to include the café’s address and hours.',
        'Bid more for searches that include the word “lunch.”',
        'Send visitors straight to the current lunch menu.'
      ],
      a: 2,
      why: 'The lunch menu fulfills the searcher’s expectation and improves the experience after the click.'
    },
    {
      q: 'A storage company advertises unit prices, but the link opens a map of all locations. Which fix improves page relevance?',
      o: [
        'Link to available units and prices at the advertised location.',
        'Add the advertised location to the headline and keep the map.',
        'Buy more searches mentioning prices near the advertised location.'
      ],
      a: 0,
      why: 'Showing prices for the location in the ad saves visitors from searching again for the promised information.'
    },
    {
      q: 'An art studio advertises weekend pottery lessons. Visitors land on a gallery and cannot find classes. What helps?',
      o: [
        'Mention a Saturday start time in the ad but keep linking to the gallery.',
        'Raise the bid for weekend pottery searches on Fridays.',
        'Link to the weekend class schedule with availability and booking details.'
      ],
      a: 2,
      why: 'The relevant page lets visitors see what qualifies for delivery today and complete the promised order.'
    }
  ],

  measure: [
    {
      q: 'A ceramics shop spent $240 on ads and earned $840 in tracked sales from them. What ROAS should you report?',
      o: ['2.5:1 (250%)', '3.5:1 (350%)', '3:1 (300%)'],
      a: 1,
      why: 'Divide the $840 in sales attributed to ads by $240 in ad spend to get a return of 3.5:1.'
    },
    {
      q: 'A running store spent $150 on ads. Ads drove $900 of its $1,500 in sales. What was the ROAS?',
      o: ['10:1 (1,000%)', '5:1 (500%)', '6:1 (600%)'],
      a: 2,
      why: 'Use the $900 from ads alone, then divide by $150 to get 6:1.'
    },
    {
      q: 'An art fair spent $400 on ads. Tracked ticket revenue from ads was $1,000. What is the ROAS?',
      o: ['2.5:1 (250%)', '1.5:1 (150%)', '1:2.5 (40%)'],
      a: 0,
      why: 'The $1,000 in ticket revenue divided by $400 in ad spend equals $2.50 per dollar spent.'
    },
    {
      q: 'A coffee roaster spent $200 on ads. Ads drove $1,400 in subscriptions, and referrals earned $600. What is the ROAS?',
      o: ['10:1 (1,000%)', '7:1 (700%)', '6:1 (600%)'],
      a: 1,
      why: 'Divide $1,400 in ad-driven sales by $200 in spend to get 7:1, excluding the other sales.'
    }
  ]
};
