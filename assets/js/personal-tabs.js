(() => {
  const tabList = document.querySelector(".personal-tabs");
  const tabs = [...tabList.querySelectorAll("a")];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")));

  tabList.setAttribute("role", "tablist");
  tabs.forEach((tab, index) => {
    tab.setAttribute("role", "tab");
    panels[index].setAttribute("role", "tabpanel");
    panels[index].setAttribute("aria-labelledby", tab.id);
    panels[index].tabIndex = 0;
  });

  function showTab(index, updateUrl = false) {
    tabs.forEach((tab, tabIndex) => {
      const active = tabIndex === index;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[tabIndex].hidden = !active;
    });

    if (updateUrl && location.hash !== tabs[index].hash) {
      history.pushState(null, "", tabs[index].hash);
    }
  }

  function followHash() {
    const index = tabs.findIndex(tab => tab.hash === location.hash);
    showTab(Math.max(index, 0));
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      showTab(index, true);
    });

    tab.addEventListener("keydown", event => {
      let next = index;
      switch (event.key) {
        case "ArrowLeft":
          next = (index - 1 + tabs.length) % tabs.length;
          break;
        case "ArrowRight":
          next = (index + 1) % tabs.length;
          break;
        case "Home":
          next = 0;
          break;
        case "End":
          next = tabs.length - 1;
          break;
        case " ":
          break;
        default:
          return;
      }
      event.preventDefault();
      showTab(next, true);
      tabs[next].focus();
    });
  });

  window.addEventListener("hashchange", followHash);
  followHash();
})();
