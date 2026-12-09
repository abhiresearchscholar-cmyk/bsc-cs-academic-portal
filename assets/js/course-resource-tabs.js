const courseTabList = document.querySelector("[data-course-tabs]");

if (courseTabList) {
  const tabs = Array.from(courseTabList.querySelectorAll('[role="tab"]'));

  function activateCourseTab(tab, updateHash) {
    tabs.forEach(function (candidate) {
      const selected = candidate === tab;
      candidate.classList.toggle("active", selected);
      candidate.setAttribute("aria-selected", String(selected));
      candidate.tabIndex = selected ? 0 : -1;
      document.getElementById(candidate.getAttribute("aria-controls")).hidden = !selected;
    });
    tab.scrollIntoView({ block: "nearest", inline: "nearest" });

    if (updateHash) {
      history.replaceState(null, "", "#" + tab.getAttribute("aria-controls"));
    }
  }

  courseTabList.addEventListener("click", function (event) {
    const tab = event.target.closest('[role="tab"]');
    if (tab && courseTabList.contains(tab)) {
      activateCourseTab(tab, true);
    }
  });

  courseTabList.addEventListener("keydown", function (event) {
    const current = tabs.indexOf(document.activeElement);
    if (current < 0) {
      return;
    }

    const next = event.key === "Home" ? 0
      : event.key === "End" ? tabs.length - 1
      : event.key === "ArrowRight" ? (current + 1) % tabs.length
      : event.key === "ArrowLeft" ? (current - 1 + tabs.length) % tabs.length
      : -1;
    if (next >= 0) {
      event.preventDefault();
      tabs[next].focus();
      activateCourseTab(tabs[next], true);
    }
  });

  function activateHashTab() {
    const tab = tabs.find(function (candidate) {
      return "#" + candidate.getAttribute("aria-controls") === location.hash;
    });
    if (tab) {
      activateCourseTab(tab, false);
    }
  }

  window.addEventListener("hashchange", activateHashTab);
  activateHashTab();
}
