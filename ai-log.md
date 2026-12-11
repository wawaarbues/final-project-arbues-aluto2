# AI Log
<!--
This file is your record of how you worked with AI (Gemini, ChatGPT, or Claude).
Using AI is allowed. Hiding it is not. This log shows your instructor that YOU
reviewed, understood, and made decisions about your code.

WHEN to add an entry:
- Every time you use AI to plan, write, explain, or debug a part of your app.
- Add the entry right after that step works, BEFORE you commit. Don't write it all at the end.

HOW to write an entry:
- Copy the template below and fill it in. Newest entry at the bottom.
- Write in your own words. Short is fine, but be specific.
- "What I changed or rejected" is the most important part. Even small changes count:
  renaming a class, fixing a bug the AI made, simplifying code, or saying no to a suggestion.
- If you used the AI's code exactly as given, write why it was okay and what you checked.

TEMPLATE (copy from here):

Entry 1: [Dec 6, 2026]
- User story: Product Catalog — US1: View available IGP products
- What I asked: "How do I display a list of IGP products on my catalog page using plain JavaScript?"
- What the AI suggested: Store products in a JavaScript array and loop through them to create product cards inside a container element in HTML.
- What I changed or rejected, and why: Renamed the container ID and card class names to match my styles.css and HTML structure, and added a fallback message in case the product array is empty.
- How I tested it: Opened the catalog page in the browser and checked that each IGP item rendered cleanly on both desktop and mobile widths.
- What I learned: Storing items in a JS array makes it easy to render dynamic lists without repeating HTML by hand


Entry 2: [Dec 6, 2026]
- User story: Product Catalog — US2: See product prices
- What I asked: "How can I format and show each item's price on its product card so students can check their budget?"
- What the AI suggested: Output the price property from each product object inside a <p> or <span> element using template literals.
- What I changed or rejected, and why: Formatted the price with a peso sign (₱) and two decimal places so budget amounts look consistent across all items.
- How I tested it: Checked several products with whole and decimal prices to verify that the currency symbol and formatting displayed properly.
- What I learned: Consistent number and currency formatting makes prices easier to scan quickly.

Entry 3: [Dec 7, 2026]
- User story: Product Catalog — US3: See product photos
- What I asked: "How do I add product images to each card using relative paths that work on GitHub Pages?"
- What the AI suggested: Set an <img> element's src attribute to each product's image path and include descriptive alt text.
- What I changed or rejected, and why: Used lowercase folder/file paths without leading slashes so relative image links resolve properly when hosted on GitHub Pages, and wrote specific alt text for each item.
- How I tested it: Tested image loading on a local server and checked for broken images or missing alt attributes.
- What I learned: Case-sensitive relative paths matter a lot once a site is published to GitHub Pages.

Entry 4: [Dec 7, 2026]
- User story: Search and Filter — US1: Search for a product by name
- What I asked: "How do I filter my products array as a student types a product name into a search box?"
- What the AI suggested: Listen to the search input's input event, convert both the input value and product name with .toLowerCase(), and use .filter() before re-rendering the cards.
- What I changed or rejected, and why: Added .trim() to ignore accidental leading or trailing spaces and displayed a "No matching products found" message when no items match.
- How I tested it: Typed partial names, uppercase/lowercase variations, and non-matching text to verify the list updated accurately.
- What I learned: Normalizing text with .toLowerCase() and .trim() prevents small typing differences from breaking search results.

Entry 5: [Dec 8, 2026]
- User story: Search and Filter — US2: Filter products by category
- What I asked: "How can I filter IGP products by category using a dropdown or filter buttons?"
- What the AI suggested: Track the selected category in a variable and filter the product array by  product.category === selectedCategory, showing all products when "all" is selected.
- What I changed or rejected, and why: Kept the search query and category filter working together instead of overwriting each other when one changes.
- How I tested it: Switched between categories and combined a category filter with a search term to check that results stayed accurate.
- What I learned: Combining filter conditions cleanly avoids unexpected resets when a user uses more than one control.

Entry 6: Dec 8, 2026[]
- User story: Search and Filter — US3: Check product availability
- What I asked: "How do I show whether an IGP item is available or out of stock and filter by availability?"
- What the AI suggested: Add an available boolean (or stock status) to each product object, display a status badge on the card, and support filtering available items.
- What I changed or rejected, and why: Added clear text labels alongside color styling so availability isn't communicated by color alone, and disabled or adjusted order actions for unavailable items.
- How I tested it: Toggled item availability in my test data and checked both the card badge and the availability filter behavior.
- What I learned: Pairing text labels with visual badges makes status clearer and more accessible to users.

Entry 7: [Dec 9, 2026]
- User story: Order Request — US1: Submit an order request
- What I asked: "How do I handle an order request form in plain JavaScript and save requests using localStorage?"
- What the AI suggested: Prevent default form submission with event.preventDefault(), validate required fields, build a request object, push it to an array, and save it with JSON.stringify() in localStorage.
- What I changed or rejected, and why: Added basic validation for empty/invalid inputs and a confirmation message after saving so students know their request was recorded.
- How I tested it: Submitted valid and incomplete forms, then refreshed the page to confirm the saved request stayed in localStorage.
- What I learned: localStorage only stores strings, so JSON.stringify() and JSON.parse() are required when saving and reading objects or arrays.


Entry 8: [Dec 9, 2026]
- User story: Order Request — US2: Choose preferred size
- What I asked: "How do I let students pick their preferred size when requesting an item like a shirt or uniform?"
- What the AI suggested: Add a <select> dropdown for sizes (or show size options when an item has sizes) and include selectedSize in the saved order request object.
- What I changed or rejected, and why: Added a <label> tied to the select element for accessibility and included a default placeholder option so users actively pick a size.
- How I tested it: Selected different sizes across test submissions and verified that the chosen size appeared in the stored request data.
- What I learned: Explicitly associating <label> elements with form inputs improves usability and accessibility on both desktop and mobile screens.


Entry 9: [Dec 10, 2026]
- User story: Order Request — US3: View request history
-  I asked: "How do I display previously submitted order requests from localStorage on my page?"
- What the AI suggested: Read the saved array from localStorage using JSON.parse(), handle the case where nothing is saved yet, and render each request into a list or table.
- What I changed or rejected, and why: Handled empty or corrupted localStorage data safely with a fallback empty array and showed a clear empty-state message when there are no requests yet.
- How I tested it: Cleared localStorage to test the empty state, submitted multiple requests, reloaded the page, and verified all past requests appeared.
- What I learned: Always handle empty or missing localStorage data first so the page doesn't throw errors on a fresh visit.

-->