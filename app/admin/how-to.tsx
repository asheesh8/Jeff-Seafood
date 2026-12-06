export default function HowTo() {
  return (
    <>
      <header>
        <h2>Help</h2>
        <p>How this editor works. Nothing on this page changes your website.</p>
      </header>

      <div className="admin-card">
        <div className="admin-flow">
          <div>
            <strong>1. Pick a box</strong>
            <span>on the Start here screen</span>
          </div>
          <div className="admin-flow-arrow" aria-hidden="true">→</div>
          <div>
            <strong>2. Type your change</strong>
            <span>or choose a new photo</span>
          </div>
          <div className="admin-flow-arrow" aria-hidden="true">→</div>
          <div>
            <strong>3. Press the green Save</strong>
            <span>it is on the website right away</span>
          </div>
        </div>
        <p className="admin-note admin-note-ok">
          You cannot break the website from here. Every section has a button at the bottom that puts
          it back to the original wording.
        </p>
      </div>

      <div className="admin-card">
        <h3>Common jobs</h3>

        <details>
          <summary>We are closed for a holiday. How do I tell people?</summary>
          <p>
            Press <strong>Notice at the top</strong>. Tick “Show the notice on the website”, type
            your message, and press the green <strong>Save changes</strong> button. Untick the box
            and save again when the notice no longer applies.
          </p>
        </details>

        <details>
          <summary>How do I change a price or add a dish?</summary>
          <p>
            Press <strong>Menus &amp; prices</strong>, then <strong>Edit</strong> next to the menu.
            Change the price in its box, or press <strong>Add a dish</strong> at the bottom of the
            list. Press the green <strong>Save this menu</strong> button when you are done.
          </p>
          <p>
            Use <strong>Add a heading</strong> to split a menu into parts like “Appetizers” and
            “Entrées”. The ▲ and ▼ buttons move a dish up or down.
          </p>
        </details>

        <details>
          <summary>How do I change a photo?</summary>
          <p>
            Open the section with the photo (for example <strong>Top of the home page</strong>),
            press <strong>Choose a new photo</strong>, and pick one from your computer or phone.
            You will see the new photo straight away. Press the green Save button to put it on the
            website. Photos from a phone are fine — they are made smaller automatically.
          </p>
        </details>

        <details>
          <summary>Our hours changed.</summary>
          <p>
            Press <strong>Opening hours</strong>. Hours are shown in two places on the website and
            both update together.
          </p>
        </details>

        <details>
          <summary>A job position has been filled.</summary>
          <p>
            Press <strong>Job openings</strong> → <strong>Edit</strong> → set “Show on the site” to{' '}
            <em>No — the position is filled</em>, and save. It disappears from the Jobs page but
            stays here, ready to switch back on later.
          </p>
        </details>
      </div>

      <div className="admin-card">
        <h3>Good to know</h3>

        <details>
          <summary>I made a mess of a section. Can I undo it?</summary>
          <p>
            Yes. At the bottom of each section press <strong>Made a mistake? Put this section back
            the way it was</strong>, then <strong>Restore the original wording</strong>. Only that
            section is changed back.
          </p>
        </details>

        <details>
          <summary>I left a box empty. What happens?</summary>
          <p>
            For most boxes the website goes back to showing the original wording, so there is never
            a hole on the page. Optional boxes, like the notice message, stay empty.
          </p>
        </details>

        <details>
          <summary>I saved, but the website looks the same.</summary>
          <p>
            Your browser may be showing an old copy. Close the website tab and open it again with
            the <strong>Open my website</strong> link on the left.
          </p>
        </details>

        <details>
          <summary>Can I use my phone or iPad?</summary>
          <p>
            Yes. Go to the same address (ending in <code>/admin</code>) on your phone or iPad. You
            can take a photo with the camera and use it straight away.
          </p>
        </details>

        <details>
          <summary>Who can get in here?</summary>
          <p>
            Anyone with the password. You stay signed in on this computer for a month. Press{' '}
            <strong>Sign out</strong> on the left when using a shared computer.
          </p>
        </details>
      </div>
    </>
  );
}
