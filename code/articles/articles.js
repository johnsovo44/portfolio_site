// The browser remembers the last story by its ID, so you can change the title.
// Keep the ID when editing a story. Give a different story a new ID.
const articles = [
    {
        id: 'spreadsheet-cleanup',
        title: 'The Case of the Duplicate Orders',
        body: 'A bakery spreadsheet counted some orders twice because two employees exported the same weekend sales. The analyst checked order IDs against the receipts before removing the duplicate rows.',
    },
    {
        id: 'sql-joins',
        title: 'The Customers Missing From the Report',
        body: 'A neighborhood bookstore used an inner join to combine its customer and order tables, dropping everyone who had yet to buy a book. A left join restored those customers and helped the team count first purchases accurately.',
    },
    {
        id: 'chart-selection',
        title: 'A Better Chart for Library Visits',
        body: 'A library replaced a pie chart of monthly visits with a line chart so staff could see how traffic changed over the year. The new view showed a midwinter dip that the staff used to schedule building repairs.',
    },
    {
        id: 'dashboard-design',
        title: 'The Dashboard With One Job',
        body: 'A community garden redesigned its dashboard to show which plots needed watering that morning. The team moved historical rainfall to a separate view so volunteers could find their assignments at a glance.',
    },
];
