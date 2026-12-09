const getElement = id => document.getElementById(id);

function getCustomerInfo() {
  if (!getElement('documentationForm').reportValidity()) return null;
  const technician = getElement('technician').value.trim();
  const name = getElement('customerName').value.trim();
  const ticket = getElement('ticket').value.trim();
  const topic = getElement('topic').value.trim();
  const attempt = Number(getElement('attempt').value);
  if (!technician || !name || !ticket || !topic) {
    getElement('status').textContent = 'Please complete all fields.';
    return null;
  }
  return { technician, name, ticket, topic, attempt };
}

function contactNotice(attempt) {
  const ordinal = { 1: '1st', 2: '2nd', 3: '3rd' }[attempt] || '1st';
  return `IMPORTANT:

This is our ${ordinal} time trying to reach you.
We will try to reach you a total of 3 times within 3 days.
After 3 attempts with no troubleshooting done, we automatically resolve your ticket.
Hope to hear from you soon.

NOTE: For an urgent issue, contact the Service Desk by phone or use the Chat option on the IT Help Service Portal at the bottom of the page.`;
}

function generateEmail({ technician, name, ticket, topic, attempt }) {
  getElement('generatedTemplate').value = `Hello ${name} ,

It's ${technician} with the IT Service Desk. We are contacting you regarding your Request ID ${ticket} : ${topic}.

If your issue is resolved, reply to this EMAIL and let me know ASAP.

If you still need assistance, reply to this EMAIL and let me know the best time to troubleshoot.

To review the latest activities for your ticket, or to add more information, enter "/request" into your browser or by clicking the following link (Digital Workplace - Help Portal (onbmc.com)).

Your tickets are located under "My Activity/Events" at the top of the page. Locate your ticket by the Request ID# above.

${contactNotice(attempt)}

Thank you,

${technician}`;
  getElement('status').textContent = 'Email generated successfully!';
}

function generateMessage({ technician, name, ticket, topic, attempt }) {
  getElement('generatedTemplate').value = `Good morning ${name}! It's ${technician} with the Progressive IT Service Desk reaching out regarding Request ID: ${ticket} | ${topic}. Just looking to confirm that you are still experiencing your issue.

${contactNotice(attempt)}`;
  getElement('status').textContent = 'Message generated successfully!';
}

function generateOOO({ technician, name, ticket, topic, attempt }) {
  getElement('generatedTemplate').value = `Hello ${name} ,

I’m with the IT Service Desk. Thank you for submitting your ticket online. We were attempting to reach out to you; however, we notice that you are Out of the Office.

At this time, we are going to resolve your ticket with the understanding that this may not be resolved. 
Our Standard Operating Procedures do dictate three (3) consecutive contact attempts and then ticket 
closure. These dates would be while you are OOO. Upon your return, please validate if your issue has 
been resolved.

You can review or update your ticket through the IT Help Service Portal by typing ‘help’ in your web 
browser. Your tickets are located under ‘My Activity/Events’ at the top of the page. Locate your ticket 
by Request ID ${ticket}.

If your issue is still not resolved and remains non-urgent, go to the IT Help Service Portal homepage. 
Scroll to the bottom of the page and click on ‘Create A Ticket’. A rep will be assigned the ticket in the 
next few days.

For immediate assistance, please contact the Service Desk by phone or use the Chat option on the IT 
Help Service Portal at the bottom of the page.

Thank you,
${technician}
The Progressive IT Service Desk
IT Help Service Portal Tickets

${contactNotice(attempt)}

Thank you,

${technician}`;
  getElement('status').textContent = 'Email generated successfully!';
}

function runGenerator(generator) {
  const info = getCustomerInfo();
  if (info) generator(info);
}

async function copyTemplate() {
  const template = getElement('generatedTemplate');
  if (!template.value) {
    getElement('status').textContent = 'Please generate a template first!';
    return;
  }
  try {
    if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard API unavailable');
    await navigator.clipboard.writeText(template.value);
    getElement('status').textContent = 'Template copied to clipboard!';
  } catch (error) {
    template.focus();
    template.select();
    try {
      if (document.execCommand('copy')) {
        getElement('status').textContent = 'Template copied to clipboard!';
        return;
      }
    } catch (error) { /* Manual copy fallback */ }
    getElement('status').textContent = 'Text selected. Press Ctrl+C to copy.';
  }
}

getElement('documentationForm').addEventListener('submit', event => event.preventDefault());
getElement('generateEmail').addEventListener('click', () => runGenerator(generateEmail));
getElement('generateOOO').addEventListener('click', () => runGenerator(generateOOO));
getElement('generateMessage').addEventListener('click', () => runGenerator(generateMessage));
getElement('copyTemplate').addEventListener('click', copyTemplate);


// Get theme button
const themeToggle = document.getElementById("themeToggle");


// Function to apply selected theme
function setTheme(darkMode) {

    // Add or remove dark class
    document.body.classList.toggle("dark", darkMode);

    // Update button text
    if (darkMode) {

        themeToggle.textContent = "☀️ Light Mode";

    } else {

        themeToggle.textContent = "🌙 Dark Mode";

    }

    // Accessibility
    themeToggle.setAttribute(
        "aria-pressed",
        String(darkMode)
    );
}


let savedTheme = "light";

try {

    savedTheme =
        localStorage.getItem("documentationTheme") || "light";

} catch (error) {

    console.log("Local storage unavailable.");

}


// Apply saved theme
setTheme(savedTheme === "dark");


themeToggle.addEventListener("click", function() {

    // Check current theme
    const isDark =
        document.body.classList.contains("dark");

    // Switch theme
    const newDarkMode = !isDark;

    setTheme(newDarkMode);

    // Save preference
    try {

        localStorage.setItem(
            "documentationTheme",
            newDarkMode ? "dark" : "light"
        );

    } catch (error) {

        console.log("Unable to save theme preference.");

    }

});
