
    const para = document.getElementById("textPara");

    document.getElementById("addBtn").onclick = function () {
      para.classList.add("highlight");
    };

    document.getElementById("removeBtn").onclick = function () {
      para.classList.remove("highlight");
    };

    document.getElementById("toggleBtn").onclick = function () {
      para.classList.toggle("highlight");
    };

    document.getElementById("checkBtn").onclick = function () {
      if (para.classList.contains("highlight")) {
        alert("Class exists");
      } else {
        alert("Class not exists");
      }
    };

    document.getElementById("buyBtn").onclick = function () {
      this.classList.toggle("active-btn");
    };

    document.getElementById("darkBtn").onclick = function () {
      document.body.classList.toggle("dark-mode");
    };
