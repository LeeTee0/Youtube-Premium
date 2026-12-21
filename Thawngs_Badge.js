// Locket Community Gold Badge — Lee Quang Thắng (Thawngs)
// Bản quyền: Lee Quang Thắng | GitHub: LeeTee0
// Bổ sung huy hiệu Gold cộng đồng trên fetchUserV2, luôn fail-open ($done({})) để không lỗi tải hồ sơ.
(function () {
  // === CẤU HÌNH ===
  var CONFIG = {
    BASE_URL: "https://chunn-suite.leo-vance-lab10.workers.dev", // Thay bằng Worker riêng nếu bạn tự host
    CACHE_KEY: "thawngs_badge_cache_v1",
    TTL_OK_MS: 10 * 60 * 1000,   // Lưu 10 phút nếu có huy hiệu
    TTL_MISS_MS: 2 * 60 * 1000,  // Lưu 2 phút nếu chưa có huy hiệu
    MAX_CACHE: 250,
    TIMEOUT_SEC: 2.0
  };

  function getStatus(res) {
    if (!res) return 0;
    return Number(res.status || res.statusCode || 0);
  }

  function readCache() {
    try {
      if (typeof $persistentStore === "undefined") return {};
      var raw = $persistentStore.read(CONFIG.CACHE_KEY);
      if (!raw) return {};
      var obj = JSON.parse(raw);
      return obj && typeof obj === "object" ? obj : {};
    } catch (_) {
      return {};
    }
  }

  function saveCacheEntry(uid, badge) {
    try {
      if (typeof $persistentStore === "undefined") return;
      var now = Date.now();
      // Đọc lại bản mới nhất để tránh các request chạy song song ghi đè nhau
      var map = readCache();
      map[uid] = { b: badge, t: now };

      var keys = Object.keys(map);
      for (var i = 0; i < keys.length; i++) {
        var entry = map[keys[i]];
        var ttl = entry && entry.b ? CONFIG.TTL_OK_MS : CONFIG.TTL_MISS_MS;
        if (!entry || now - (entry.t || 0) >= ttl) {
          delete map[keys[i]];
        }
      }

      keys = Object.keys(map);
      if (keys.length > CONFIG.MAX_CACHE) {
        keys.sort(function (a, b) {
          return ((map[a] && map[a].t) || 0) - ((map[b] && map[b].t) || 0);
        });
        for (var j = 0; j < keys.length - CONFIG.MAX_CACHE; j++) {
          delete map[keys[j]];
        }
      }
      $persistentStore.write(JSON.stringify(map), CONFIG.CACHE_KEY);
    } catch (_) {}
  }

  function extractTarget(obj) {
    if (!obj || typeof obj !== "object") return null;
    if (obj.result && obj.result.data && typeof obj.result.data === "object" && obj.result.data.uid) {
      return obj.result.data;
    }
    if (obj.data && typeof obj.data === "object" && obj.data.uid) {
      return obj.data;
    }
    if (obj.uid) return obj;
    return null;
  }

  function applyBadge(obj, target, badge) {
    if (!badge) return $done({});
    target.badge = badge;
    try {
      return $done({ body: JSON.stringify(obj) });
    } catch (_) {
      return $done({});
    }
  }

  try {
    if (typeof $response === "undefined" || !$response || !$response.body) {
      return $done({});
    }
    var resCode = getStatus($response);
    if (resCode && resCode !== 200) return $done({});

    var obj = JSON.parse($response.body);
    var target = extractTarget(obj);
    if (!target || typeof target.uid !== "string") return $done({});

    var uid = target.uid.trim();
    if (!uid || !/^[A-Za-z0-9:_-]{3,128}$/.test(uid)) return $done({});
    if (target.badge === "locket_gold") return $done({});

    var now = Date.now();
    var cache = readCache();
    var hit = cache[uid];
    if (hit) {
      var ttl = hit.b ? CONFIG.TTL_OK_MS : CONFIG.TTL_MISS_MS;
      if (now - (hit.t || 0) < ttl) {
        return hit.b ? applyBadge(obj, target, hit.b) : $done({});
      }
    }

    if (typeof $httpClient === "undefined" || !CONFIG.BASE_URL) {
      return $done({});
    }

    $httpClient.post(
      {
        url: CONFIG.BASE_URL.replace(/\/+$/, "") + "/api/community/badge",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid: uid }),
        timeout: CONFIG.TIMEOUT_SEC
      },
      function (err, resp, data) {
        if (err || getStatus(resp) !== 200 || !data) {
          return $done({});
        }
        try {
          var parsed = JSON.parse(data);
          var badge = parsed && parsed.badge === "locket_gold" ? "locket_gold" : "";
          saveCacheEntry(uid, badge);
          return badge ? applyBadge(obj, target, badge) : $done({});
        } catch (_) {
          return $done({});
        }
      }
    );
  } catch (_) {
    return $done({});
  }
})();
