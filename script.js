const button = document.querySelector("button")

button.addEventListener("click", () => {
  Notification.requestPermission().then(perm => {
    if (perm === "granted") {
      const notification = new Notification("Example notification", {
        body: Math.random(),
        data: { hello: "world" },
        icon: "Logo Centered.png",
        // tag: "Welcome Message",
      })

      notification.addEventListener("error", e => {
        alert("error")
      })
    }
  })
})
