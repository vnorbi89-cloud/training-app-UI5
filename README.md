## test external services(BTP destinations) locally

1. update ui5.yaml, add customMiddleware:
  customMiddleware:
    - name: fiori-tools-proxy
      afterMiddleware: compression
      configuration:
        ignoreCertErrors: false # If set to true, certificate errors will be ignored. E.g. self-signed certificates will be 
        backend:
          - path: /facts
            pathReplace: /
            destination: FACTS
      
2. add destination Additional Properties
    WebIDEEnabled = true
    HTML5.DynamicDestination = true
   
3. use 'npm start'
    "start": "ui5 serve --port 8080 -o index.html",
    "startlocally": "ui5 serve --config ui5.yaml -o index.html"


## simple FETCH
try {
    const payload = {};
    const response = await fetch(`./...`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) {
        console.log("error response", data);
        return;
    }
    console.log(data);

} catch (error) {
    console.log(error);
}


