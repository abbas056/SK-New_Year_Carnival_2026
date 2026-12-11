import { baserUrl } from "./../baserUrl";
export const userRankRewards = [
  { id: 1, rank: "1st", share: 50, days: 15 },
  { id: 2, rank: "2nd", share: 25, days: 10 },
  { id: 3, rank: "3rd", share: 15, days: 7 },
  { id: 4, rank: "4th", share: 7, days: 3 },
  { id: 5, rank: "5th", share: 3, days: 3 },
];

export const talentRankRewards = [
  { id: 1, rank: "1st", gems: 2000000, days: 7 },
  { id: 2, rank: "2nd", gems: 1500000, days: 5 },
  { id: 3, rank: "3rd", gems: 1000000, days: 3 },
  { id: 4, rank: "4th", gems: 500000, days: 2 },
  { id: 5, rank: "5th", gems: 500000, days: 2 },
];

export const userRankItems = [
  "Snowy Sleigh Frame (New)",
  "Snowy Sleigh Room skin (New)",
];

export const talentRankItems = [
  "Christmas Bell frame",
  "Christmas Bell Room skin",
];

export const guideContent = {
  English: [
    {
      id: "event",
      title: "Event",
      blocks: [
        {
          type: "p",
          text: "When you send event gifts, you will get Festival Coins.",
        },
        {
          type: "p",
          text: "20,000 beans of event gift sent = 1 Festival Coin.",
        },
        {
          type: "p",
          text: "With these points, you will be able to play this event.",
        },
      ],
    },
    {
      id: "sleigh",
      title: "Sleigh Racing",
      blocks: [
        {
          type: "p",
          text: "This is the first part of the event. In this part, you can race your sleigh, collect rewards and unlock exciting upgrades.",
        },
        {
          type: "p",
          text: 'A "My Festival Coins" counter is displayed on the webpage.',
        },
        {
          type: "p",
          text: 'A "Beans Towards Next Coin" counter is displayed on the webpage to show your remaining Beans progress toward the next Festival Coin.',
        },
        {
          type: "p",
          text: "Every 20,000 Beans spent on eligible Event Gifts earns you 1 Festival Coin.",
        },
        {
          type: "p",
          text: "Gifting across different talents is combined, and any remaining Beans will carry forward toward the next Festival Coin.",
        },
        {
          type: "p",
          text: "A sleigh racing section is displayed on the webpage.",
        },
        {
          type: "p",
          text: 'A text input box with a default value of "1" and a maximum value of "999" is displayed on the webpage.',
        },
        {
          type: "p",
          text: 'You can enter the number of moves you want to make and tap the "GO" button.',
        },
        { type: "p", text: "Each move requires 1 Festival Coin." },
        {
          type: "p",
          text: "If you do not have enough Festival Coins for the selected number of moves, the operation will not start and no coins will be deducted.",
        },
        {
          type: "p",
          text: "Every move will give you one random reward and additional sleigh distance.",
        },
        {
          type: "p",
          text: "The base distance for each move is randomly selected between 10 and 20 meters.",
        },
        {
          type: "p",
          text: "Beans and account rewards will be credited immediately, while Christmas Cookies and Jalebis will be added to their respective inventories.",
        },
        {
          type: "p",
          text: "Your total distance will increase with every move.",
        },
        { type: "h", text: "Sleigh Upgrades" },
        {
          type: "p",
          text: "Two sleigh upgrades are available during the event: Christmas Snowman and Luxury Sleigh.",
        },
        {
          type: "p",
          text: "Both upgrades are locked by default and unlock automatically when you reach their required total distance.",
        },
        { type: "h", text: "Christmas Snowman" },
        {
          type: "p",
          text: "Unlocks automatically when you reach 2,000 total meters.",
        },
        {
          type: "p",
          text: "Adds a fixed 10 meters to the base distance of every subsequent move.",
        },
        {
          type: "p",
          text: "Once unlocked, it remains active throughout the event.",
        },
        { type: "h", text: "Luxury Sleigh" },
        {
          type: "p",
          text: "Unlocks automatically when you reach 10,000 total meters.",
        },
        {
          type: "p",
          text: "Adds an additional random 10–20 meters to every subsequent move, along with the Christmas Snowman bonus.",
        },
        {
          type: "p",
          text: "Once unlocked, it remains active throughout the event.",
        },
        {
          type: "table",
          headers: ["Sleigh Stage", "Distance Per Move"],
          rows: [
            ["Initial Sleigh", "10–20 meters"],
            ["Christmas Snowman", "20–30 meters"],
            ["Christmas Snowman + Luxury Sleigh", "30–50 meters"],
          ],
        },
        {
          type: "p",
          text: "Both upgrades remain active until the event ends and cannot be removed.",
        },
        {
          type: "p",
          text: "Newly unlocked upgrades take effect from the next move, including remaining moves in the same batch.",
        },
        {
          type: "p",
          text: "The move that unlocks an upgrade does not receive that newly unlocked upgrade's bonus.",
        },
        { type: "h", text: "Milestone Bar" },
        {
          type: "p",
          text: "A Milestone Bar is displayed on the webpage to track your total sleigh distance.",
        },
        {
          type: "p",
          text: "Every time you reach another 1,000 meters, you will receive an additional random reward.",
        },
        {
          type: "p",
          text: "The first milestone is at 1,000 meters, followed by 2,000, 3,000 meters and so on.",
        },
        {
          type: "p",
          text: "The 2,000-meter and 10,000-meter upgrade milestones also provide their corresponding milestone rewards.",
        },
        { type: "p", text: "Each milestone can be rewarded only once." },
        {
          type: "p",
          text: "Milestone rewards are separate from the regular sleigh rewards.",
        },
        { type: "h", text: "Sleigh Racing Records" },
        { type: "p", text: "A records section is displayed on the webpage." },
        {
          type: "p",
          text: "Your records will show the time (GMT), number of moves, total distance and rewards received.",
        },
        {
          type: "p",
          text: "You can check your previous racing activities and rewards.",
        },
      ],
    },
    {
      id: "hunts",
      title: "New Year Hunts",
      blocks: [
        {
          type: "p",
          text: "This is the second part of the event. In this section, you can explore two different hunts, find hidden gifts, and win exciting rewards.",
        },
        { type: "p", text: "There are two types of hunts:" },
        {
          type: "p",
          text: "New Year Gift Hunt: Use Christmas Cookies to explore tiles.",
        },
        {
          type: "p",
          text: "New Year Grand Hunt: Use Jalebi to explore tiles.",
        },
        {
          type: "p",
          text: "Both hunts have separate food balances, maps, and reward pools.",
        },
        { type: "h", text: "How to Play" },
        {
          type: "p",
          text: "You can access both hunts from the New Year Hunts section on the event page.",
        },
        {
          type: "p",
          text: "Gift Hunt is selected by default. You can switch to Grand Hunt whenever you want.",
        },
        {
          type: "p",
          text: "Each hunt has its own 3 × 3 map containing 9 tiles.",
        },
        {
          type: "p",
          text: "Every map has 1 hidden gift and 8 ordinary reward tiles.",
        },
        {
          type: "p",
          text: "Each unexplored tile requires 1 unit of its corresponding food to open.",
        },
        { type: "p", text: "Tap any unexplored tile to reveal its reward." },
        {
          type: "p",
          text: "If you open an ordinary tile, you will receive one reward from that hunt's Ordinary Tile Reward Pool.",
        },
        {
          type: "p",
          text: "After opening an ordinary tile, the map remains available. You can continue exploring the remaining tiles.",
        },
        {
          type: "p",
          text: "If you find the hidden gift, you will immediately receive a Beans reward and a special account reward from that hunt's Hidden Gift Reward Pool.",
        },
        {
          type: "p",
          text: "Finding the hidden gift completes the current map. A new map will open automatically in the same hunt.",
        },
        {
          type: "p",
          text: "Any remaining food can be used to explore the new map.",
        },
        {
          type: "p",
          text: "The other hunt's map and food balance will remain unchanged.",
        },
        { type: "h", text: "Food Required for Each Hunt" },
        {
          type: "table",
          headers: ["Hunt", "Required Food", "Cost per Tile"],
          rows: [
            ["New Year Gift Hunt", "Christmas Cookie", "1 Cookie"],
            ["New Year Grand Hunt", "Jalebi", "1 Jalebi"],
          ],
        },
        { type: "p", text: "Each map contains only one hidden gift." },
        {
          type: "p",
          text: "The hidden gift's position is fixed for each map.",
        },
        { type: "p", text: "The other eight tiles contain ordinary rewards." },
        {
          type: "p",
          text: "You cannot manually refresh a map before finding its hidden gift.",
        },
        { type: "p", text: "Explored tiles cannot be charged again." },
        {
          type: "p",
          text: "Both hunt maps and their progress carry over between days.",
        },
        {
          type: "p",
          text: "Using food in either hunt does not increase your Sleigh Racing distance or leaderboard points.",
        },
        {
          type: "p",
          text: "Unused food and unfinished maps will expire when the event ends.",
        },
      ],
    },
    {
      id: "checkin",
      title: "Daily Check-In",
      blocks: [
        {
          type: "p",
          text: "This is the third part of the event. In this part, you can complete a daily check-in and receive rewards by sending event gifts.",
        },
        {
          type: "p",
          text: "You need to send event gifts worth 500 Beans in one day to complete your daily check-in.",
        },
        {
          type: "p",
          text: "Once your event gifting reaches 500 Beans, your check-in will be completed automatically, and you will receive a reward.",
        },
        {
          type: "p",
          text: "Both users and talents can participate in Daily Check-In.",
        },
        {
          type: "p",
          text: "You must send event gifts to complete your daily check-in.",
        },
        { type: "p", text: "Each account can complete check-in once per day." },
        {
          type: "p",
          text: "Both users and talents must send event gifts from their own accounts to qualify.",
        },
        { type: "p", text: "Receiving gifts will not count toward check-in." },
        {
          type: "p",
          text: "Sending more event gifts after completing your check-in will not give you another check-in for that day.",
        },
        {
          type: "p",
          text: "Your check-in rewards follow a repeating five-check-in cycle.",
        },
        {
          type: "p",
          text: "Your progress is based on the total number of completed check-ins. Consecutive days are not required.",
        },
        {
          type: "p",
          text: "When you reach 3, 7, and 14 completed check-ins, you will also receive additional milestone rewards.",
        },
        {
          type: "p",
          text: "After completing 14 check-ins, you can continue earning the regular daily rewards on the remaining event days.",
        },
        {
          type: "p",
          text: "Your daily gifting progress will reset every day at 00:00:00 GMT.",
        },
        {
          type: "p",
          text: "Any remaining Beans toward your next Festival Coin will carry over to the next day.",
        },
        {
          type: "p",
          text: "Each additional milestone reward can be claimed only once.",
        },
      ],
    },
    {
      id: "talent",
      title: "Talent Gameplay",
      blocks: [
        {
          type: "p",
          text: "Talents earn wishing chances by receiving gifts and use them to draw Gems or account rewards.",
        },
        {
          type: "p",
          text: "Completing 10, 50, 100 and 200 total wishes upgrades the pool and unlocks one Bean Bag at each milestone.",
        },
        {
          type: "p",
          text: "The next live session automatically releases pending bags in order.",
        },
        { type: "h", text: "Gift Receipts and Wishing Chances" },
        { type: "h", text: "How to Earn Wishing Chances" },
        {
          type: "p",
          text: "Every 100,000 Beans worth of eligible event gifts received earns 1 wishing chance.",
        },
        {
          type: "p",
          text: "Any remaining Beans toward the next chance carry over between event days.",
        },
        {
          type: "p",
          text: "Each completed wish uses 1 chance and increases the talent's total completed wishes by 1.",
        },
        {
          type: "p",
          text: "Received event gifts also count toward the Overall Talent Leaderboard.",
        },
        {
          type: "p",
          text: "Using wishing chances does not reduce the talent's leaderboard points.",
        },
        {
          type: "p",
          text: "Rewards received through gameplay do not count as event gifts.",
        },
        {
          type: "p",
          text: "You can make wishes from the event page even when you are offline.",
        },
        {
          type: "p",
          text: "Wishing chances, completed wishes, reward level and pending Bean Bags carry over between event days.",
        },
        { type: "h", text: "Five Pool Levels and Upgrade Thresholds" },
        {
          type: "p",
          text: "Talents progress through five reward levels by completing wishes. Each level has its own reward pool.",
        },
        {
          type: "p",
          text: "Talents can unlock up to four Bean Bags during the event.",
        },
        {
          type: "p",
          text: "Wishes can continue at Level 5, but no further Bean Bags will be unlocked.",
        },
        {
          type: "p",
          text: "The wish that completes an upgrade milestone uses the current level's reward pool. The next wish uses the upgraded level's reward pool.",
        },
        {
          type: "p",
          text: "Each wish randomly grants a reward from the talent's current reward pool. Rewards are credited immediately.",
        },
        { type: "h", text: "How to Make Wishes" },
        {
          type: "p",
          text: "Open the Talent Gameplay section on the event page.",
        },
        {
          type: "p",
          text: "Check your available wishing chances and current reward level.",
        },
        {
          type: "p",
          text: "Enter the number of wishes you want to make, from 1 to 999.",
        },
        {
          type: "p",
          text: "Tap Make a Wish to use your chances and receive rewards.",
        },
        {
          type: "p",
          text: "You can make one wish at a time or submit multiple wishes in one batch.",
        },
        {
          type: "p",
          text: "If you do not have enough chances for the selected number, the operation will not start and no chances will be deducted.",
        },
        {
          type: "p",
          text: "Rewards and progress are updated after each wish.",
        },
        {
          type: "p",
          text: "When an upgrade milestone is reached, the new reward level and corresponding Bean Bag are unlocked immediately.",
        },
        {
          type: "p",
          text: "At Level 5, the event page displays Maximum Level Reached. Talents can still continue making wishes.",
        },
        {
          type: "p",
          text: "Talents unlock Bean Bags by completing the required number of wishes. Unlocked Bean Bags are added to a pending list and released automatically during the talent's next live session.",
        },
        { type: "h", text: "User Eligibility and Claim Limits" },
        {
          type: "p",
          text: "Users must follow the talent issuing the Bean Bag to claim it.",
        },
        {
          type: "p",
          text: "Users who are not following the talent must follow first and then try claiming again.",
        },
        { type: "p", text: "Each user can claim each Bean Bag only once." },
        {
          type: "p",
          text: "Each account can successfully claim up to 3 Bean Bags per GMT day across all rooms.",
        },
        {
          type: "p",
          text: "Different Bean Bags from the same talent can be claimed separately.",
        },
        {
          type: "p",
          text: "Each successful claim counts toward the daily limit. Unsuccessful attempts do not count.",
        },
        { type: "p", text: "The daily claim limit resets at 00:00:00 GMT." },
        {
          type: "p",
          text: "Talents cannot claim Bean Bags issued in their own rooms.",
        },
        {
          type: "p",
          text: "Each successful user receives one share immediately.",
        },
        {
          type: "p",
          text: "Once all shares are claimed or the claim period ends, the Bean Bag closes. Unclaimed shares are not awarded later.",
        },
      ],
    },
    {
      id: "overall",
      title: "Event Gifting (Overall)",
      blocks: [
        { type: "h", text: "For users" },
        {
          type: "p",
          text: "In the overall ranking, the top 5 users will receive rewards.",
        },
        {
          type: "p",
          text: "Users will be ranked according to the total Beans spent on eligible event gifts during the event.",
        },
        {
          type: "p",
          text: "Gifts sent to different talents will be combined in the user's total ranking score.",
        },
        { type: "h", text: "For talents" },
        {
          type: "p",
          text: "In the overall ranking, the top 5 talents will receive rewards.",
        },
        {
          type: "p",
          text: "Talents will be ranked according to the total Gems value of eligible event gifts received during the event.",
        },
        {
          type: "p",
          text: "Gifts received from different users will be combined in the talent's total ranking score.",
        },
      ],
    },
    {
      id: "daily",
      title: "Daily Ranking",
      blocks: [
        { type: "h", text: "For users" },
        {
          type: "p",
          text: "The top 5 users in the daily ranking will receive rewards.",
        },
        {
          type: "p",
          text: "Users will be ranked according to the sleigh distance added during the day, including base distance and active upgrade bonuses.",
        },
        {
          type: "p",
          text: "If two or more users have the same distance, the user who reached that distance first will rank higher.",
        },
        {
          type: "p",
          text: "Each daily leaderboard runs from 00:00:00 to 23:59:59 GMT.",
        },
        {
          type: "p",
          text: "The daily leaderboard will close at 00:00:00 GMT the next day, and rewards will be sent automatically.",
        },
      ],
    },
  ],
  "Urdu/Hindi": [
    {
      id: "event",
      title: "Event",
      blocks: [
        {
          type: "p",
          text: "Jab aap Event Gifts send karenge, toh aapko Festival Coins milenge.",
        },
        {
          type: "p",
          text: "Har 20,000 Beans ke Event Gifts send karne par aapko 1 Festival Coin milega.",
        },
        {
          type: "p",
          text: "In Festival Coins ki madad se aap is event ko play kar sakenge.",
        },
      ],
    },
    {
      id: "sleigh",
      title: "Sleigh Racing",
      blocks: [
        {
          type: "p",
          text: "Yeh event ka pehla part hai. Is part mein aap apni sleigh race kar sakte hain, rewards collect kar sakte hain aur exciting upgrades unlock kar sakte hain.",
        },
        {
          type: "p",
          text: 'Webpage par "My Festival Coins" ka counter display hoga.',
        },
        {
          type: "p",
          text: 'Webpage par "Beans Towards Next Coin" ka counter bhi display hoga, jo aapko batayega ke agla Festival Coin hasil karne ke liye kitne Beans aur spend karne baqi hain.',
        },
        {
          type: "p",
          text: "Har 20,000 Beans spend karne par, eligible Event Gifts ke zariye, aapko 1 Festival Coin milega.",
        },
        {
          type: "p",
          text: "Different talents ko ki gayi gifting ko combine kiya jayega, aur remaining Beans agla Festival Coin hasil karne ke liye carry forward ho jayenge.",
        },
        {
          type: "p",
          text: "Webpage par Sleigh Racing ka section display hoga.",
        },
        {
          type: "p",
          text: 'Webpage par ek text input box display hoga, jiski default value "1" aur maximum value "999" hogi.',
        },
        {
          type: "p",
          text: 'Aap jitne moves karna chahte hain, unki tadaad enter karke "GO" button par tap kar sakte hain.',
        },
        { type: "p", text: "Har move ke liye 1 Festival Coin required hoga." },
        {
          type: "p",
          text: "Agar aapke paas selected moves ke liye sufficient Festival Coins nahi hain, toh operation start nahi hoga aur koi bhi coin deduct nahi kiya jayega.",
        },
        {
          type: "p",
          text: "Har move par aapko ek random reward aur additional sleigh distance milega.",
        },
        {
          type: "p",
          text: "Har move ki base distance randomly 10 se 20 meters ke darmiyan select hogi.",
        },
        {
          type: "p",
          text: "Beans aur account rewards foran aapke account mein credit ho jayenge, jabke Christmas Cookies aur Jalebis aapki respective inventories mein add ho jayenge.",
        },
        {
          type: "p",
          text: "Har move ke saath aapka total distance increase hota rahega.",
        },
        { type: "h", text: "Sleigh Upgrades" },
        {
          type: "p",
          text: "Event ke dauran sleigh ke 2 upgrades available honge: Christmas Snowman aur Luxury Sleigh.",
        },
        {
          type: "p",
          text: "Dono upgrades default taur par locked honge aur required total distance complete karne par automatically unlock ho jayenge.",
        },
        { type: "h", text: "Christmas Snowman" },
        {
          type: "p",
          text: "2,000 total meters complete karne par automatically unlock ho jayega.",
        },
        {
          type: "p",
          text: "Unlock hone ke baad har subsequent move ki base distance mein fixed 10 meters add ho jayenge.",
        },
        {
          type: "p",
          text: "Ek baar unlock hone ke baad yeh poore event ke dauran active rahega.",
        },
        { type: "h", text: "Luxury Sleigh" },
        {
          type: "p",
          text: "10,000 total meters complete karne par automatically unlock ho jayega.",
        },
        {
          type: "p",
          text: "Unlock hone ke baad har subsequent move mein additional random 10–20 meters add honge, jo Christmas Snowman ke bonus ke saath milenge.",
        },
        {
          type: "p",
          text: "Ek baar unlock hone ke baad yeh poore event ke dauran active rahega.",
        },
        {
          type: "table",
          headers: ["Sleigh Stage", "Distance Per Move"],
          rows: [
            ["Initial Sleigh", "10–20 meters"],
            ["Christmas Snowman", "20–30 meters"],
            ["Christmas Snowman + Luxury Sleigh", "30–50 meters"],
          ],
        },
        {
          type: "p",
          text: "Dono upgrades event ke end tak active rahenge aur inhein remove nahi kiya ja sakta.",
        },
        {
          type: "p",
          text: "Newly unlocked upgrades next move se apply honge, chahe wohi batch ke remaining moves hi kyun na hon.",
        },
        {
          type: "p",
          text: "Jis move par upgrade unlock hoga, us move par newly unlocked upgrade ka bonus apply nahi hoga.",
        },
        { type: "h", text: "Milestone Bar" },
        {
          type: "p",
          text: "Webpage par ek Milestone Bar display hoga, jahan aap apni total sleigh distance track kar sakte hain.",
        },
        {
          type: "p",
          text: "Har additional 1,000 meters complete karne par aapko ek extra random reward milega.",
        },
        {
          type: "p",
          text: "Pehla milestone 1,000 meters par hoga, uske baad 2,000, 3,000 meters aur isi tarah aage milestones honge.",
        },
        {
          type: "p",
          text: "2,000 meters aur 10,000 meters wale upgrade milestones par unke corresponding milestone rewards bhi milenge.",
        },
        {
          type: "p",
          text: "Har milestone ka reward sirf ek baar diya jayega.",
        },
        {
          type: "p",
          text: "Milestone rewards regular sleigh rewards se alag honge.",
        },
        { type: "h", text: "Sleigh Racing Records" },
        { type: "p", text: "Webpage par ek Records section display hoga." },
        {
          type: "p",
          text: "Aapke records mein time (GMT), moves ki tadaad, total distance aur received rewards show honge.",
        },
        {
          type: "p",
          text: "Aap apni previous racing activities aur hasil kiye gaye rewards check kar sakte hain.",
        },
      ],
    },
    {
      id: "hunts",
      title: "New Year Hunts",
      blocks: [
        {
          type: "p",
          text: "Yeh event ka doosra part hai. Is section mein aap 2 different hunts explore kar sakte hain, hidden gifts find kar sakte hain aur exciting rewards jeet sakte hain.",
        },
        { type: "p", text: "Ismein 2 types ki hunts available hongi:" },
        {
          type: "p",
          text: "New Year Gift Hunt: Tiles explore karne ke liye Christmas Cookies use karein.",
        },
        {
          type: "p",
          text: "New Year Grand Hunt: Tiles explore karne ke liye Jalebi use karein.",
        },
        {
          type: "p",
          text: "Dono hunts ke food balances, maps aur reward pools alag-alag honge.",
        },
        { type: "h", text: "How to Play" },
        {
          type: "p",
          text: "Aap event page par New Year Hunts section se dono hunts access kar sakte hain.",
        },
        {
          type: "p",
          text: "Gift Hunt default taur par selected hogi. Aap jab chahein Grand Hunt par switch kar sakte hain.",
        },
        {
          type: "p",
          text: "Har hunt ka apna 3 × 3 map hoga, jismein total 9 tiles hongi.",
        },
        {
          type: "p",
          text: "Har map mein 1 hidden gift aur 8 ordinary reward tiles hongi.",
        },
        {
          type: "p",
          text: "Har unexplored tile open karne ke liye us hunt ki corresponding food ka 1 unit required hoga.",
        },
        {
          type: "p",
          text: "Kisi bhi unexplored tile par tap karein aur uska reward reveal karein.",
        },
        {
          type: "p",
          text: "Agar aap ordinary tile open karte hain, toh aapko us hunt ke Ordinary Tile Reward Pool se ek reward milega.",
        },
        {
          type: "p",
          text: "Ordinary tile open karne ke baad map available rahega. Aap baqi remaining tiles bhi explore kar sakte hain.",
        },
        {
          type: "p",
          text: "Agar aapko hidden gift mil jata hai, toh aapko foran Beans reward aur us hunt ke Hidden Gift Reward Pool se ek special reward milega.",
        },
        {
          type: "p",
          text: "Hidden gift find karne par current map complete ho jayega aur usi hunt mein automatically ek naya map open ho jayega.",
        },
        {
          type: "p",
          text: "Aapki remaining food new map explore karne ke liye use ki ja sakti hai.",
        },
        {
          type: "p",
          text: "Doosri hunt ka map aur food balance bilkul unchanged rahega.",
        },
        { type: "h", text: "Food Required for Each Hunt" },
        {
          type: "table",
          headers: ["Hunt", "Required Food", "Cost per Tile"],
          rows: [
            ["New Year Gift Hunt", "Christmas Cookie", "1 Cookie"],
            ["New Year Grand Hunt", "Jalebi", "1 Jalebi"],
          ],
        },
        { type: "p", text: "Har map mein sirf 1 hidden gift hoga." },
        {
          type: "p",
          text: "Hidden gift ki position har map ke liye fixed hogi.",
        },
        { type: "p", text: "Baqi 8 tiles mein ordinary rewards honge." },
        {
          type: "p",
          text: "Hidden gift find karne se pehle aap manually map refresh nahi kar sakte.",
        },
        {
          type: "p",
          text: "Ek baar explore ki gayi tiles par dobara charge nahi kiya jayega.",
        },
        {
          type: "p",
          text: "Dono hunts ke maps aur unki progress agle din bhi carry forward hogi.",
        },
        {
          type: "p",
          text: "Kisi bhi hunt mein food use karne se aapki Sleigh Racing distance ya leaderboard points increase nahi honge.",
        },
        {
          type: "p",
          text: "Event khatam hone par unused food aur incomplete maps expire ho jayenge.",
        },
      ],
    },
    {
      id: "checkin",
      title: "Daily Check-In",
      blocks: [
        {
          type: "p",
          text: "Is part mein aap daily check-in complete karke event gifts send karne par rewards hasil kar sakte hain.",
        },
        {
          type: "p",
          text: "Daily check-in complete karne ke liye aapko ek din mein 500 Beans ke event gifts send karne honge.",
        },
        {
          type: "p",
          text: "Jaise hi aapki event gifting 500 Beans tak pohanch jayegi, aapka check-in automatically complete ho jayega aur aapko reward mil jayega.",
        },
        {
          type: "p",
          text: "Users aur Talents dono Daily Check-In mein hissa le sakte hain.",
        },
        {
          type: "p",
          text: "Daily Check-In complete karne ke liye aapko event gifts send karne honge.",
        },
        {
          type: "p",
          text: "Har account se din mein sirf ek baar check-in complete kiya ja sakta hai.",
        },
        {
          type: "p",
          text: "Qualify karne ke liye Users aur Talents dono ko apne hi account se event gifts send karne honge.",
        },
        {
          type: "p",
          text: "Gifts receive karne se Daily Check-In count nahi hoga.",
        },
        {
          type: "p",
          text: "Check-in complete hone ke baad additional event gifts send karne se us din ka doosra check-in nahi milega.",
        },
        {
          type: "p",
          text: "Aapke check-in rewards 5 check-ins ke repeating cycle ke mutabiq milenge.",
        },
        {
          type: "p",
          text: "Aapki progress total completed check-ins par based hogi. Consecutive days check-in karna zaroori nahi hai.",
        },
        {
          type: "p",
          text: "3, 7 aur 14 completed check-ins par aapko additional milestone rewards bhi milenge.",
        },
        {
          type: "p",
          text: "14 check-ins complete karne ke baad bhi aap event ke remaining days mein regular daily rewards hasil kar sakte hain.",
        },
        {
          type: "p",
          text: "Aapki daily gifting progress har din 00:00:00 GMT par reset ho jayegi.",
        },
        {
          type: "p",
          text: "Agla Festival Coin hasil karne ke liye remaining Beans next day carry forward ho jayenge.",
        },
        {
          type: "p",
          text: "Har additional milestone reward sirf ek baar claim kiya ja sakta hai.",
        },
      ],
    },
    {
      id: "talent",
      title: "Talent Gameplay",
      blocks: [
        {
          type: "p",
          text: "Talents event gifts receive karke Wishing Chances earn karenge aur in chances ko use karke Gems ya account rewards draw kar sakenge.",
        },
        {
          type: "p",
          text: "Total 10, 50, 100 aur 200 wishes complete karne par reward pool upgrade hoga aur har milestone par ek Bean Bag unlock hoga.",
        },
        {
          type: "p",
          text: "Talents ke next live session mein pending Bean Bags automatically sequence ke mutabiq release honge.",
        },
        { type: "h", text: "Gift Receipts and Wishing Chances" },
        { type: "h", text: "How to Earn Wishing Chances" },
        {
          type: "p",
          text: "Har 100,000 Beans ke eligible event gifts receive karne par talent ko 1 Wishing Chance milega.",
        },
        {
          type: "p",
          text: "Agla Wishing Chance hasil karne ke liye remaining Beans next event day mein carry forward ho jayenge.",
        },
        {
          type: "p",
          text: "Har completed wish par 1 Wishing Chance use hoga aur talent ke total completed wishes mein 1 add ho jayega.",
        },
        {
          type: "p",
          text: "Received event gifts Overall Talent Leaderboard mein bhi count honge.",
        },
        {
          type: "p",
          text: "Wishing Chances use karne se talent ke leaderboard points kam nahi honge.",
        },
        {
          type: "p",
          text: "Gameplay ke zariye milne wale rewards event gifts mein count nahi honge.",
        },
        {
          type: "p",
          text: "Aap offline hone ke bawajood event page se wishes kar sakte hain.",
        },
        {
          type: "p",
          text: "Wishing Chances, completed wishes, reward level aur pending Bean Bags ki progress event ke agle din bhi carry forward hogi.",
        },
        { type: "h", text: "Five Pool Levels and Upgrade Thresholds" },
        {
          type: "p",
          text: "Talents wishes complete karke 5 reward levels mein progress karenge. Har level ka apna reward pool hoga.",
        },
        {
          type: "p",
          text: "Talents event ke dauran maximum 4 Bean Bags unlock kar sakte hain.",
        },
        {
          type: "p",
          text: "Level 5 par bhi wishes continue ki ja sakti hain, lekin iske baad koi additional Bean Bag unlock nahi hoga.",
        },
        {
          type: "p",
          text: "Jis wish se upgrade milestone complete hoga, us par current level ka reward pool apply hoga. Uske baad next wish upgraded level ke reward pool se hogi.",
        },
        {
          type: "p",
          text: "Har wish par talent ke current reward pool se randomly ek reward milega. Rewards foran credit ho jayenge.",
        },
        { type: "h", text: "How to Make Wishes" },
        {
          type: "p",
          text: "Event page par Talent Gameplay section open karein.",
        },
        {
          type: "p",
          text: "Apne available Wishing Chances aur current reward level check karein.",
        },
        {
          type: "p",
          text: "Jitni wishes karna chahte hain, unki tadaad 1 se 999 ke darmiyan enter karein.",
        },
        {
          type: "p",
          text: "Apne chances use karne aur rewards hasil karne ke liye Make a Wish par tap karein.",
        },
        {
          type: "p",
          text: "Aap ek waqt mein ek wish kar sakte hain ya multiple wishes ek hi batch mein submit kar sakte hain.",
        },
        {
          type: "p",
          text: "Agar selected wishes ke liye aapke paas sufficient chances nahi hain, toh operation start nahi hoga aur koi bhi chance deduct nahi hoga.",
        },
        {
          type: "p",
          text: "Har wish ke baad rewards aur progress update ho jayegi.",
        },
        {
          type: "p",
          text: "Upgrade milestone complete hote hi new reward level aur corresponding Bean Bag immediately unlock ho jayega.",
        },
        {
          type: "p",
          text: "Level 5 par event page par Maximum Level Reached display hoga. Talents iske baad bhi wishes continue kar sakenge.",
        },
        {
          type: "p",
          text: "Talents required number of wishes complete karke Bean Bags unlock karenge.",
        },
        {
          type: "p",
          text: "Unlock hone wale Bean Bags pending list mein add ho jayenge aur talent ke next live session ke dauran automatically release honge.",
        },
        { type: "h", text: "User Eligibility and Claim Limits" },
        {
          type: "p",
          text: "Bean Bag claim karne ke liye users ka us talent ko follow karna zaroori hai jisne Bean Bag issue kiya hai.",
        },
        {
          type: "p",
          text: "Jo users talent ko follow nahi kar rahe, unhein pehle talent ko follow karna hoga aur phir dobara claim karne ki koshish karni hogi.",
        },
        {
          type: "p",
          text: "Har user ek Bean Bag sirf ek baar claim kar sakta hai.",
        },
        {
          type: "p",
          text: "Har account GMT day ke dauran tamam rooms mila kar maximum 3 Bean Bags successfully claim kar sakta hai.",
        },
        {
          type: "p",
          text: "Ek hi talent ke different Bean Bags alag-alag claim kiye ja sakte hain.",
        },
        {
          type: "p",
          text: "Har successful claim daily limit mein count hoga. Unsuccessful attempts count nahi honge.",
        },
        {
          type: "p",
          text: "Daily claim limit har din 00:00:00 GMT par reset ho jayegi.",
        },
        {
          type: "p",
          text: "Talents apne khud ke rooms mein issue kiye gaye Bean Bags claim nahi kar sakte.",
        },
        {
          type: "p",
          text: "Har successful user ko foran ek share mil jayega.",
        },
        {
          type: "p",
          text: "Jab tamam shares claim ho jayenge ya claim period end ho jayega, toh Bean Bag close ho jayega. Unclaimed shares baad mein award nahi kiye jayenge.",
        },
      ],
    },
    {
      id: "overall",
      title: "Event Gifting (Overall)",
      blocks: [
        { type: "h", text: "Users ke liye" },
        {
          type: "p",
          text: "Overall ranking mein Top 5 users ko rewards milenge.",
        },
        {
          type: "p",
          text: "Users ki ranking event ke dauran eligible event gifts par spend kiye gaye total Beans ke mutabiq hogi.",
        },
        {
          type: "p",
          text: "Different talents ko send kiye gaye gifts ko combine karke user ka total ranking score calculate kiya jayega.",
        },
        { type: "h", text: "Talents ke liye" },
        {
          type: "p",
          text: "Overall ranking mein Top 5 talents ko rewards milenge.",
        },
        {
          type: "p",
          text: "Talents ki ranking event ke dauran receive kiye gaye eligible event gifts ki total Gems value ke mutabiq hogi.",
        },
        {
          type: "p",
          text: "Different users se receive kiye gaye gifts ko combine karke talent ka total ranking score calculate kiya jayega.",
        },
      ],
    },
    {
      id: "daily",
      title: "Daily Ranking",
      blocks: [
        { type: "h", text: "Users ke liye" },
        {
          type: "p",
          text: "Daily ranking mein Top 5 users ko rewards milenge.",
        },
        {
          type: "p",
          text: "Users ki ranking din ke dauran add ki gayi total sleigh distance ke mutabiq hogi, jismein base distance aur active upgrade bonuses dono shamil honge.",
        },
        {
          type: "p",
          text: "Agar 2 ya zyada users ki distance same hoti hai, toh jo user pehle woh distance achieve karega, uski ranking higher hogi.",
        },
        {
          type: "p",
          text: "Har daily leaderboard 00:00:00 se 23:59:59 GMT tak chalega.",
        },
        {
          type: "p",
          text: "Daily leaderboard agle din 00:00:00 GMT par close ho jayega aur rewards automatically send kar diye jayenge.",
        },
      ],
    },
  ],
};

export function rewGet(rewDesc) {
  var rewImg;
  if (rewDesc.includes("Beans")) {
    rewImg = baserUrl + "/streamkar/rewards/beanbag.png";
  } else if (rewDesc.includes("Maestro") || rewDesc.includes("maestro ")) {
    rewImg = baserUrl + "/streamkar/rewards/maestro.png";
  } else {
    rewImg = baserUrl + "/streamkar/rewards/galaComingSoon.png";
  }
  return rewImg;
}
export const EventGifts = [
  {
    id: 1,
    name: "Jolly Hauler",
    price: "5,000",
    img: `${baserUrl}streamkar/gifts/40011808.png`,
  },
  {
    id: 2,
    name: "Secret Santa",
    price: "25,000",
    img: `${baserUrl}streamkar/gifts/40001469.png`,
  },
  {
    id: 3,
    name: "Snow Bash",
    price: "50,000",
    img: `${baserUrl}streamkar/gifts/40011793.png`,
  },
  {
    id: 4,
    name: "Christmas Feast",
    price: "100,000",
    img: `${baserUrl}streamkar/gifts/.png`,
  },
];
