
export function openEmail(email: string) {
  const gmailUrl =
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

  let timeoutId: number;

  function cleanup() {
    window.clearTimeout(timeoutId);

    window.removeEventListener("blur", cleanup);

    document.removeEventListener(
      "visibilitychange",
      handleVisibilityChange
    );
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      cleanup();
    }
  }

  window.addEventListener("blur", cleanup);

  document.addEventListener(
    "visibilitychange",
    handleVisibilityChange
  );

  // Attempt Gmail fallback after 1.5 seconds
  timeoutId = window.setTimeout(() => {
    cleanup();

    if (!document.hidden && document.hasFocus()) {
        window.open(gmailUrl, "_blank", "noopener,noreferrer");
    }
    
  }, 1500);

  // Attempt to open the default email application
  window.location.href = `mailto:${email}`;
}
