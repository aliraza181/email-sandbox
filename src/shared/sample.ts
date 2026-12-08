// One Wavelength-style message, loaded into every editor so their output can be compared like for like.
const banner =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="160"><rect width="560" height="160" fill="#14365d"/><circle cx="470" cy="80" r="52" fill="#f2b632"/><text x="32" y="92" font-family="Georgia" font-size="34" fill="#fff">Class of 2016 Reunion</text></svg>`,
  )

export const sampleHtml = `<h1>Hi {{first_name}}, the reunion is on!</h1>
<p>We're bringing the <strong>Class of 2016</strong> back to campus on <em>Saturday 14 March</em>. It's been ten years, and a lot of you have asked for this.</p>
<p><img src="${banner}" alt="Reunion banner" width="560"></p>
<h2>What's planned</h2>
<ul>
<li>Campus walk with the alumni office at 11:00</li>
<li>Lunch at the Commons, hosted by {{class_rep}}</li>
<li>Evening drinks at the Boathouse</li>
</ul>
<p style="text-align:center"><a href="https://example.org/reunion">Reserve your place</a></p>
<p>Can't make it? Reply to this email and we'll share photos afterwards.</p>
<p>Best wishes,<br>The Alumni Relations team</p>`

export const tryList = [
  "Type a merge field such as {{first_name}} and check it survives in the HTML.",
  "Insert an image from your computer.",
  "Resize and centre the image.",
  "Select text and add a link.",
  "Paste a paragraph copied from Gmail or Word.",
  "Compare the Email preview with the editor: does it look the same?",
  "Copy the HTML into a test send and open it in Gmail on iPhone.",
]
