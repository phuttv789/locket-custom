let body = $response.body;

try {
    let obj = JSON.parse(body);

    if (obj && obj.parameters) {
        for (let key in obj.parameters) {
            let k = key.toLowerCase();
            if (k.includes("duration") || k.includes("video") || k.includes("limit")) {
                if (obj.parameters[key].defaultValue) {
                    obj.parameters[key].defaultValue.value = "45";
                }
            }
            if (k.includes("badge") || k.includes("gold") || k.includes("premium")) {
                if (obj.parameters[key].defaultValue) {
                    obj.parameters[key].defaultValue.value = "true";
                }
            }
        }
    }

    if (obj && obj.config) {
        obj.config.max_video_duration = 45;
        obj.config.gold_badge = true;
    }

    body = JSON.stringify(obj);
} catch (e) {
    console.log("locket.js error: " + e);
}

$done({ body });
