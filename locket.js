let body = $response.body;

if (body) {
  try {
    let obj = JSON.parse(body);

    if (!obj.entries) {
      obj.entries = {};
    }

    // 1. Nâng thời lượng quay video lên 60 giây
    obj.entries["max_video_duration_seconds"] = "60";
    obj.entries["video_recording_max_duration"] = "60";
    obj.entries["locket_gold_video_duration_seconds"] = "60";

    // 2. Kích hoạt chế độ chụp Photobooth (PTB)
    obj.entries["photobooth_enabled"] = "true";
    obj.entries["is_photobooth_enabled"] = "true";
    obj.entries["camera_photobooth_enabled"] = "true";
    obj.entries["photobooth_roll_enabled"] = "true";

    // 3. Mở khóa các tính năng Gold hỗ trợ khác (tải ảnh thư viện, huy hiệu)
    obj.entries["camera_roll_enabled"] = "true";
    obj.entries["locket_gold_enabled"] = "true";
    obj.entries["custom_app_icons_enabled"] = "true";

    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    $done({});
  }
} else {
  $done({});
}
