// Toggle main section content by clicking the section header (h2.arrow)
document.querySelectorAll(".expandable").forEach(section => {
  const header = section.querySelector("h2.arrow");
  if (!header) return;
  const content = section.querySelector(".content");

  header.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = content.style.display === "block";
    content.style.display = isOpen ? "none" : "block";

    // If closing, also reset any inner contents
    if (isOpen) {
      // hide all project details
      content.querySelectorAll(".project-details").forEach(d => {
        d.classList.remove("active");
      });
      // remove active tab highlight
      content.querySelectorAll(".project-categories span").forEach(tab => {
        tab.classList.remove("active");
      });
    }
  });
});

// ✅ Projects: show categories horizontally and load details on click
document.querySelectorAll(".project-categories span").forEach(tab => {
  tab.addEventListener("click", () => {
    const targetId = tab.getAttribute("data-target");

    // hide all details
    document.querySelectorAll(".project-details").forEach(d => {
      d.classList.remove("active");
    });

    // remove old active tab highlight
    document.querySelectorAll(".project-categories span").forEach(t => {
      t.classList.remove("active");
    });

    // show selected details
    document.getElementById(targetId).classList.add("active");

    // highlight active tab
    tab.classList.add("active");
  });
});
