/***********************************************
> Locket Gold • Lee Quang Thắng
> Bản gọn nhẹ cho Locket qua Shadowrocket:
> Mở khóa Gold, Video dài, Camera Styles, mở cờ Filter gốc từ server
> và bộ Caption Tự Chỉnh (Chữ + Màu + Icon) + 2027.
***********************************************/

// ============================================================
// 0. KHU VỰC TÙY BIẾN NHANH (CHỈ CẦN SỬA TRONG KHỐI NÀY)
// ============================================================
var USER_CONFIG = {
  // Đổi số phiên bản này để làm mới cache widgetFrameId và ETag
  assetVersion: "2.2.70",

  // Host dự phòng cho ảnh khung widget & popup (nếu widgetFrameUrl / popup.imageUrl để trống)
  baseUrl: "https://chunn-suite.leo-vance-lab10.workers.dev",

  // Tùy chọn: điền thêm Project Number Firebase nếu Locket đổi sang project số khác
  firebaseProjectNumber: "",

  // true = luôn dùng widgetFrameUrl và customCaptions ở dưới, không kế thừa dữ liệu carried từ response
  customizationExplicit: false,

  // URL khung widget (đặt "none" nếu muốn tắt hoàn toàn và không phụ thuộc ảnh ngoài)
  widgetFrameUrl: "https://pin.it/4cvboU8hR",

  // Thời lượng video tối đa phía client (giây) & dung lượng tối đa (bytes)
  videoMaxDuration: 60.0,
  maxFileSizeBytes: 104857600,
  maxFriendsCount: "999999",

  // true = ẩn nút đăng ký Gold trên Android (android_subscribe_gold_button_enabled = "false")
  hideAndroidSubscribeButton: true,

  // Bản quyền & popup giới thiệu
  attention: "Locket Gold • Lee Quang Thắng",
  popup: {
    tag: "LOCKET GOLD",
    title: "Locket Gold",
    itemTitle: "✨ Lee Quang Thắng",
    body: "Locket Gold đã kích hoạt • Bản quyền & tùy biến bởi Lee Quang Thắng 💛",
    imageUrl: "https://ibb.co/Ld1v4wcP",
    primaryButtonTitle: "Bắt đầu",
    campaign: "lqt_locket_gold"
  },

  // Thêm tối đa 10 caption riêng vào nhóm "✨ Caption của tôi"
  // Ví dụ:
  // { text: "Đi học thôi", colors: ["#0D9488", "#0F766E"], icon: "📚", textColor: "#FFFFFF" }
  customCaptions: [],

  // Thêm hẳn các nhóm caption mới (không giới hạn 10 item)
  extraOverlaySections: [],

  // Bật thêm feature gate mới (áp dụng cho cả feature_gates và feature_gates_override)
  extraFeatureGates: {},

  // Ghi đè hoặc thêm bất kỳ key Remote Config cấp ngoài nào (ưu tiên cao nhất)
  extraEntries: {}
};

// Biến dùng chung đồng bộ từ USER_CONFIG
var ASSET_VERSION = String(USER_CONFIG.assetVersion || "2.2.70");
var BASE_URL = String(USER_CONFIG.baseUrl || "").replace(/\/+$/, "");

// ============================================================
// DANH SÁCH FEATURE GATES
// ============================================================
var FEATURE_GATES = {
  app_icon_picker: "enabled", appIconPicker: "enabled",
  camera_roll: "enabled", cameraRoll: "enabled",
  camera_theme: "enabled", cameraTheme: "enabled",
  gold_camera_themes: "enabled",
  camera_styles: "enabled", cameraStyles: "enabled", camera_styles_enabled: "enabled",
  camera_viewfinder_controls: "enabled", cameraViewfinderControls: "enabled",
  camera_filter_sheet: "enabled", cameraFilterSheet: "enabled",
  camera_filters: "enabled", cameraFilters: "enabled",
  custom_filters: "enabled", customFilters: "enabled",
  allows_custom_filters: "enabled", allowsCustomFilters: "enabled",
  custom_filter_generation: "enabled", customFilterGeneration: "enabled",
  ai_looks: "enabled", aiLooks: "enabled",
  ai_filters: "enabled", aiFilters: "enabled",
  ai_generation: "enabled", aiGeneration: "enabled",
  create_look: "enabled", createLook: "enabled",
  create_looks: "enabled", createLooks: "enabled",
  generative_filters: "enabled", generativeFilters: "enabled",
  generative_ai: "enabled", generativeAi: "enabled",
  prompt_filters: "enabled", promptFilters: "enabled",
  custom_appearance: "enabled", customAppearance: "enabled",
  makeover: "enabled", makeoverEnabled: "enabled",
  verified_badge: "enabled", verifiedBadge: "enabled",
  locket_views: "enabled", locketViews: "enabled",
  long_captions: "enabled", longCaptions: "enabled",
  longer_video: "enabled", longerVideo: "enabled",
  longer_videos: "enabled", longerVideos: "enabled",
  video_recording: "enabled", videoRecording: "enabled",
  video_upload: "enabled", videoUpload: "enabled",
  camera_roll_video: "enabled", cameraRollVideo: "enabled",
  unlimited_friends: "enabled", unlimitedFriends: "enabled",
  priority_support: "enabled", prioritySupport: "enabled",
  profile_badge: "enabled", profileBadge: "enabled",
  remove_ads: "enabled", removeAds: "enabled",
  video: "enabled",
  custom_widget_frames: "enabled", customWidgetFrames: "enabled",
  streak_recovery: "enabled", streakRecovery: "enabled",
  holiday_effects: "enabled", holidayEffects: "enabled",
  holiday_filters: "enabled", holidayFilters: "enabled",
  holiday_moments: "enabled", holidayMoments: "enabled",
  view_holiday_moments: "enabled", viewHolidayMoments: "enabled",
  can_view_holiday_effects: "enabled", canViewHolidayEffects: "enabled",
  seasonal_effects: "enabled", seasonalEffects: "enabled",
  seasonal_frames: "enabled", seasonalFrames: "enabled",
  view_all_history: "enabled", viewAllHistory: "enabled",
  past_moments: "enabled", pastMoments: "enabled",
  all_access: "enabled", allAccess: "enabled",
  gold_entitlement: "enabled", goldEntitlement: "enabled",
  camera_filter_holidays: "enabled", cameraFilterHolidays: "enabled",
  effects: "enabled",
  filter_packs: "enabled", filterPacks: "enabled",
  moment_effects: "enabled", momentEffects: "enabled",
  moment_reactions_effects: "enabled", momentReactionsEffects: "enabled",
  calendar_rewind: "enabled", calendarRewind: "enabled",
  locket_yearbook: "enabled", locketYearbook: "enabled",
  yearbook: "enabled",
  year_in_review: "enabled", yearInReview: "enabled",
  music_caption_full_preview: "enabled", musicCaptionFullPreview: "enabled",
  music_caption_lyrics: "enabled", musicCaptionLyrics: "enabled",
  celebrity_inbox: "enabled", celebrityInbox: "enabled",
  conversation_drafts: "enabled", conversationDrafts: "enabled",
  user_data_export: "enabled", userDataExport: "enabled",
  username_suggestions: "enabled", usernameSuggestions: "enabled"
};

// ============================================================
// HÀM HỖ TRỢ
// ============================================================
function fnv1a(text) {
  var hash = 2166136261;
  for (var i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function parseJsonSafe(str) {
  if (!str || typeof str !== "string") return null;
  try {
    var parsed = JSON.parse(str);
    return (parsed && typeof parsed === "object" && !Array.isArray(parsed)) ? parsed : null;
  } catch (e) {
    return null;
  }
}

function parseJsonArraySafe(str) {
  if (!str || typeof str !== "string") return null;
  try {
    var parsed = JSON.parse(str);
    return Array.isArray(parsed) ? parsed : null;
  } catch (e) {
    return null;
  }
}

function mergeJsonEntry(existingStr, patchObj) {
  var base = parseJsonSafe(existingStr) || {};
  return JSON.stringify(Object.assign({}, base, patchObj));
}

function widgetFrameId(url) {
  return "lqt_widget_" + fnv1a(ASSET_VERSION + ":" + url).toString(16);
}

function isCustomWidgetId(id) {
  return /^(lqt|chunn)_widget_/.test(id || "");
}

function carriedPersonalization(entries) {
  var p = parseJsonSafe(entries.lqt_personalization || entries.chunn_personalization);
  if (
    !p || p.v !== 1 || typeof p.frame !== "string" || p.frame.length > 2048 ||
    (p.frame !== "none" && !/^https:\/\/[^\s"'<>]+$/i.test(p.frame)) ||
    !Array.isArray(p.captions) || p.captions.length > 10
  ) {
    return null;
  }
  var captions = [];
  for (var i = 0; i < p.captions.length; i++) {
    var c = p.captions[i];
    if (
      !c || typeof c.text !== "string" || !c.text.trim() || c.text.length > 60 ||
      !Array.isArray(c.colors) || !c.colors.length || c.colors.length > 2 ||
      c.colors.some(function (color) { return typeof color !== "string" || !/^#[0-9a-f]{6}$/i.test(color); })
    ) {
      return null;
    }
    captions.push({
      text: c.text.trim(),
      colors: c.colors.slice(),
      icon: typeof c.icon === "string" ? c.icon.slice(0, 8) : "",
      textColor: c.textColor === "#111827" ? "#111827" : "#FFFFFF"
    });
  }
  return { v: 1, frame: p.frame, captions: captions };
}

function clearWidgetSelection(entries) {
  var event = parseJsonSafe(entries.widget_frame_event);
  if (event && isCustomWidgetId(event.uid)) delete entries.widget_frame_event;

  var config = parseJsonSafe(entries.widget_frames_config);
  if (config && Array.isArray(config.styles)) {
    config.styles = config.styles.filter(function (style) { return style && !isCustomWidgetId(style.id); });
    if (isCustomWidgetId(config.default_style)) {
      if (config.styles.length) config.default_style = config.styles[0].id;
      else { delete config.default_style; config.enabled = false; }
    }
    entries.widget_frames_config = JSON.stringify(config);
  }

  var ids = parseJsonArraySafe(entries.widget_frame_styles);
  if (ids) {
    entries.widget_frame_styles = JSON.stringify(ids.filter(function (id) { return !isCustomWidgetId(id); }));
  }

  var seasonal = parseJsonSafe(entries.seasonal_frames_config);
  if (seasonal && isCustomWidgetId(seasonal.current_season_theme)) {
    delete entries.seasonal_frames_config;
  }
}

function selectedWidgetConfig(entries, frameUrl) {
  if (!frameUrl || frameUrl === "none") return null;
  var selectedId = widgetFrameId(frameUrl);
  var previous = parseJsonSafe(entries.widget_frames_config) || {};
  var styles = Array.isArray(previous.styles) ? previous.styles.slice() : [];
  styles = styles.filter(function (style) { return style && style.id !== selectedId; });
  styles.unshift({ id: selectedId, name: "Khung đã chọn • Lee Quang Thắng", url: frameUrl });

  var ids = parseJsonArraySafe(entries.widget_frame_styles) || [];
  ids = ids.filter(function (id) { return typeof id === "string" && id !== selectedId; });
  ids.unshift(selectedId);

  return {
    event: {
      uid: selectedId,
      url: frameUrl,
      use_local_time_zone: true,
      placement: "below",
      start_at: "2020-01-01T00:00:00",
      end_at: "2099-12-31T23:59:59"
    },
    config: Object.assign({}, previous, {
      enabled: true,
      allow_custom_frames: true,
      unlock_all_styles: true,
      default_style: selectedId,
      styles: styles
    }),
    ids: ids,
    seasonal: {
      enabled: true,
      auto_rotate: false,
      override_default: true,
      current_season_theme: selectedId
    }
  };
}

// ============================================================
// LUỒNG CHÍNH (BỌC TRY/CATCH NGOÀI CÙNG ĐỂ AN TOÀN KHI PARSE)
// ============================================================
(function () {
  try {
    var reqUrl = (typeof $request !== "undefined" && $request && $request.url) ? $request.url : "";
    var remoteConfigMatch = /^https:\/\/firebaseremoteconfig\.googleapis\.com\/v1\/projects\/([^/?#]+)\/namespaces\/[^/?#]+:fetch(?:[?#]|$)/.exec(reqUrl);
    var locketProjectNumber = "641029076083";
    var configuredProject = /^\d+$/.test(USER_CONFIG.firebaseProjectNumber || "") ? USER_CONFIG.firebaseProjectNumber : "";

    if (
      !remoteConfigMatch ||
      (
        remoteConfigMatch[1] !== "locket-4252a" &&
        remoteConfigMatch[1] !== locketProjectNumber &&
        (!configuredProject || remoteConfigMatch[1] !== configuredProject)
      )
    ) {
      $done({});
      return;
    }

    // ---- NHÁNH HTTP-REQUEST: Xóa header cache 304 ----
    if (typeof $response === "undefined" || $response === null) {
      var reqHeaders = ($request && $request.headers) ? Object.assign({}, $request.headers) : {};
      delete reqHeaders["If-None-Match"];
      delete reqHeaders["if-none-match"];
      delete reqHeaders["If-Modified-Since"];
      delete reqHeaders["if-modified-since"];
      delete reqHeaders["x-goog-if-none-match"];
      delete reqHeaders["X-Goog-If-None-Match"];

      var reqResult = { headers: reqHeaders };
      if ($request && $request.body) reqResult.body = $request.body;
      $done(reqResult);
      return;
    }

    // ---- NHÁNH HTTP-RESPONSE: Vá Firebase Remote Config ----
    var rawBody = $response.body || "";
    var statusCode = Number($response.status || $response.statusCode || 0);
    var obj = parseJsonSafe(rawBody);
    if (statusCode !== 200 || !obj || !obj.entries || typeof obj.entries !== "object" || Array.isArray(obj.entries)) {
      $done({});
      return;
    }

    var activeWidgetFrameUrl = USER_CONFIG.widgetFrameUrl || (BASE_URL ? (BASE_URL + "/assets/frame_gold_royal.png") : "none");
    var activeCustomCaptions = Array.isArray(USER_CONFIG.customCaptions) ? USER_CONFIG.customCaptions.slice() : [];
    var carried = carriedPersonalization(obj.entries);

    if (!USER_CONFIG.customizationExplicit && carried) {
      activeWidgetFrameUrl = carried.frame;
      activeCustomCaptions = carried.captions;
    }
    if (USER_CONFIG.customizationExplicit || carried) {
      obj.entries.lqt_personalization = JSON.stringify({
        v: 1,
        frame: activeWidgetFrameUrl,
        captions: activeCustomCaptions
      });
    }

    var videoDuration = Number(USER_CONFIG.videoMaxDuration) || 60.0;
    var durationStr = videoDuration.toFixed(1);
    var durationMs = Math.round(videoDuration * 1000);
    var maxFileSize = String(Number(USER_CONFIG.maxFileSizeBytes) || 104857600);
    var maxFileSizeNum = Number(maxFileSize);
    var extraGates = (USER_CONFIG.extraFeatureGates && typeof USER_CONFIG.extraFeatureGates === "object") ? USER_CONFIG.extraFeatureGates : {};
    var extraEntries = (USER_CONFIG.extraEntries && typeof USER_CONFIG.extraEntries === "object") ? USER_CONFIG.extraEntries : {};
    var extraOverlaySections = Array.isArray(USER_CONFIG.extraOverlaySections) ? USER_CONFIG.extraOverlaySections : [];
    var popupCfg = USER_CONFIG.popup || {};
    var subscribeBtnFlag = USER_CONFIG.hideAndroidSubscribeButton ? "false" : "true";

    // Tạo hash cấu hình để đồng bộ templateVersion & ETag
    var origTplVer = Number(obj.templateVersion || 0) || 0;
    var cfgSig = [
      ASSET_VERSION,
      activeWidgetFrameUrl,
      JSON.stringify(activeCustomCaptions),
      durationStr,
      subscribeBtnFlag,
      JSON.stringify(extraGates),
      JSON.stringify(extraEntries),
      JSON.stringify(extraOverlaySections)
    ].join("|");
    var cfgHash = fnv1a(cfgSig);

    obj.state = "UPDATE";
    obj.templateVersion = String(Math.max(origTplVer + 1, 9000000000000 + cfgHash));
    obj.Attention = USER_CONFIG.attention;

    var mergedFeatureGates = Object.assign({}, FEATURE_GATES, extraGates);

    // 1. Gold, Feature Gates & Paywall
    var popupItem = {
      title: popupCfg.itemTitle || "✨ Lee Quang Thắng",
      body: popupCfg.body || "Locket Gold đã kích hoạt • Lee Quang Thắng"
    };
    var resolvedPopupImg = popupCfg.imageUrl || (BASE_URL ? (BASE_URL + "/assets/chunn_cat.png") : "");
    if (resolvedPopupImg) popupItem.imageURL = resolvedPopupImg;

    Object.assign(obj.entries, {
      feature_gates: mergeJsonEntry(obj.entries.feature_gates, mergedFeatureGates),
      feature_gates_override: mergeJsonEntry(obj.entries.feature_gates_override, mergedFeatureGates),
      upsell_features: JSON.stringify({
        app_icon_picker: true,
        camera_roll: true,
        camera_theme: true,
        locket_views: true,
        remove_ads: true,
        custom_widget_frames: true,
        holiday_effects: false,
        holiday_filters: false,
        filters: false,
        camera_filters: false
      }),
      paywall_presentation_config: JSON.stringify({
        uid: "paywall_testflight",
        onboarding: false,
        after_sent_moment: false,
        on_foreground: false,
        interval: 259200000,
        profile_banner: true
      }),
      history_gold_upsell_slot_config: JSON.stringify({
        appearance_probability: 0,
        uid: "disabled",
        show_first_probability: 0,
        first_slot_position: 999999,
        interval: 999999
      }),
      holiday_effects_enabled: "true",
      holiday_filters_enabled: "true",
      holiday_moments_enabled: "true",
      camera_filter_holidays_enabled: "true",
      can_view_holiday_effects: "true",
      view_holiday_moments: "true",
      camera_filters_enabled: "true",
      camera_filter_sheet_enabled: "true",
      allows_custom_filters: "true",
      show_filter_button: "true",
      custom_filters_enabled: "true",
      custom_filters_unlocked: "true",
      custom_filter_quota: "9999",
      custom_filters_max_per_day: "9999",
      unlimited_custom_filters: "true",
      ai_filters_enabled: "true",
      ai_looks_enabled: "true",
      create_look_enabled: "true",
      create_looks_enabled: "true",
      generative_filters_enabled: "true",
      makeover_enabled: "true",
      custom_appearance_enabled: "true",
      share_history_prompt_enabled: "false",
      feature_discovery_popup_config: JSON.stringify({
        tag: popupCfg.tag || "LOCKET GOLD",
        tag_gradient: true,
        tag_style: "gold_gradient",
        title: popupCfg.title || "Locket Gold",
        feature_set: [popupItem],
        primary_button_title: popupCfg.primaryButtonTitle || "Bắt đầu",
        campaign: popupCfg.campaign || "lqt_locket_gold",
        start_at: "2020-01-01T00:00:00",
        end_at: "2099-12-31T23:59:59",
        use_local_time_zone: true
      }),
      android_subscribe_gold_button_enabled: subscribeBtnFlag,
      profile_badge_visible: "true",
      lunar_new_year_app_icon_enabled: "true",
      celebrity_inbox_enabled: "true",
      celebrity_vip_qr_redemption_enabled: "true",
      chat_hyperlink_enabled_mode: "always_enabled",
      conversation_drafts_enabled: "true",
      group_contact_invites_enabled: "true",
      groups_onboarding_accept_invite_preview_enabled: "true",
      signup_custom_profile_picture: "true",
      user_data_export_enabled: "true",
      username_suggestions_enabled: "true",
      mh_mic_enabled_v16: "true",
      cameraRollSecondaryFlashButtonEnabled: "true",
      qrCodeScanningEnabled: "true",
      longerVideosEnabled: "true",
      livePhotoCaptureEnabled: "true"
    });

    // 2. Chặn quảng cáo & tracking Sentry
    Object.assign(obj.entries, {
      android_photo_quality_balance: "balanced",
      android_upload_use_webp_thumbnail: "true",
      photo_quality_balance: "balanced",
      upload_use_webp_thumbnail: "true",
      year_of_the_horse_icon_enabled: "true",
      history_ads_mode: "off",
      history_ads_prefetch_count: "0",
      history_ads_prefetch_immediate: "false",
      history_ads_prefetch_reroute: "false",
      history_ads_dynamic_insertion: "false",
      history_ads_refresh_prefetch_on_foreground: "false",
      history_ads_floor_price: "0",
      history_ads_floor_price_att: "0",
      history_ad_log_displayed_on_background: "false",
      sentry_sample_rate: "0",
      sentry_network_tracing: "false",
      sentry_performance_tracking: "false",
      sentry_trace_sample_rate: "0",
      sentry_profiles_sample_rate: "0"
    });

    // 3. Camera, Video, Styles & mở khóa cờ Filter gốc (giữ nguyên danh sách từ server)
    obj.entries.camera = mergeJsonEntry(obj.entries.camera, {
      gold_max_duration: videoDuration, goldMaxDuration: videoDuration,
      max_duration: videoDuration, maxDuration: videoDuration,
      video_max_duration: videoDuration, videoMaxDuration: videoDuration,
      video_duration: videoDuration, videoDuration: videoDuration,
      ultra_wide: true, ultraWide: true,
      volume_button: true, volumeButton: true,
      flash_button: true, telephoto: true,
      filters: true, effects: true,
      microphone: true, microphone_enabled: true, sound_enabled: true
    });

    obj.entries.camera_roll = mergeJsonEntry(obj.entries.camera_roll, {
      gold_max_duration: videoDuration, goldMaxDuration: videoDuration,
      video_max_duration: videoDuration, videoMaxDuration: videoDuration,
      max_duration: videoDuration, maxDuration: videoDuration,
      trim_max_duration: videoDuration, trimMaxDuration: videoDuration,
      camera_roll_max_duration: videoDuration, camera_roll_video_max_duration: videoDuration,
      maximum_duration: videoDuration, maximumDuration: videoDuration,
      max_file_size: maxFileSizeNum, max_upload_bytes: maxFileSizeNum, max_size_bytes: maxFileSizeNum,
      flash_button: true
    });

    obj.entries.video_config = mergeJsonEntry(obj.entries.video_config, {
      enabled: true,
      max_duration: videoDuration,
      recording_duration: videoDuration,
      longer_videos_duration: videoDuration,
      camera_roll_enabled: true,
      max_length: videoDuration
    });

    obj.entries.android_camera_video_recording = JSON.stringify({
      free: { maximum_duration: durationMs, size: 720, file_type: "mp4", video_codec: "h265" },
      gold: { maximum_duration: durationMs, size: 1080, file_type: "mp4", video_codec: "h265" }
    });

    if (obj.entries.camera_filter_config) {
      obj.entries.camera_filter_config = mergeJsonEntry(obj.entries.camera_filter_config, {
        allows_custom_filters: true,
        show_filter_button: true,
        sheet_enabled: true,
        custom_filters_enabled: true,
        custom_filters_unlocked: true,
        custom_filter_generation_enabled: true,
        allows_custom_prompts: true,
        unlimited_custom_filters: true,
        max_custom_filters: 9999,
        custom_filter_quota: 9999,
        ai_looks_enabled: true,
        ai_filters_enabled: true,
        generative_filters_enabled: true,
        is_gold_required: false,
        gold_required: false,
        requires_gold: false,
        is_free: true
      });
    }

    Object.assign(obj.entries, {
      live_photos: JSON.stringify({ capture: true, viewing: true, catch_up: true, widget_looping_mode: "never" }),
      camera_roll_preview_enabled: "true",
      camera_styles_enabled: "true",
      camera_styles_premium: "false",
      camera_style_entry: "true",
      camera_style_library: "true",
      camera_style_gold_badge: "true",
      camera_style_digicam: "true",
      camera_style_point_and_shoot: "true",
      camera_style_noir: "true",
      camera_style_vhs: "true",
      camera_style_disposable: "true",
      camera_style_golden_hour: "true",
      camera_style_atlas_35mm: "true",
      camera_style_home_movie: "true",
      camera_style_daydream: "true",
      camera_style_bubblegum: "true",
      camera_style_lofi: "true",
      camera_style_fisheye: "true",
      camera_style_laptop: "true",
      camera_style_cybershot_w80: "true",
      camera_style_funsaver: "true",
      camera_style_instax_mini_12: "true",
      camera_style_leica_m6: "true",
      camera_style_polaroid_600: "true",
      camera_style_quicksnap: "true",
      camera_style_ricoh_gr_iii: "true",
      camera_style_super_8: "true",
      camera_roll_video_enabled: "true",
      camera_roll_video_upload_enabled: "true",
      internal_camera_roll_video_upload_enabled: "true",
      longer_camera_roll_videos_enabled: "true",
      camera_roll_video_max_duration: durationStr,
      camera_roll_max_duration: durationStr,
      camera_roll_duration: durationStr,
      max_video_duration: durationStr,
      video_max_duration: durationStr,
      video_trim_max_duration: durationStr,
      trim_max_duration: durationStr,
      gold_max_duration: durationStr,
      goldMaxDuration: durationStr,
      longer_video_duration: durationStr,
      longer_videos_duration: durationStr,
      longer_video_max_duration: durationStr,
      longer_videos_max_duration: durationStr,
      video_duration: durationStr,
      video_record_max_duration: durationStr,
      video_record_duration: durationStr,
      max_recorded_duration: durationStr,
      recording_max_duration: durationStr,
      recording_duration: durationStr,
      maximum_duration: durationStr,
      video_maximum_duration: durationStr,
      camera_video_maximum_duration: durationStr,
      video_recording_maximum_duration: durationStr,
      max_file_size: maxFileSize,
      max_upload_bytes: maxFileSize,
      video_sound_enabled: "true",
      microphone_enabled: "true",
      camera_microphone_enabled: "true",
      audio_session_deactivation_enabled: "true",
      zoom_enabled: "true"
    });

    // 4. Bạn bè & Đề xuất
    var maxFriends = String(USER_CONFIG.maxFriendsCount || "999999");
    Object.assign(obj.entries, {
      max_friends_count: maxFriends,
      friend_limit_mode: "0",
      soft_friend_limit_threshold_count: maxFriends,
      show_friend_limit_on_cam: "false",
      signup_max_friends_count: maxFriends,
      celebrity_inbox_limit: maxFriends,
      friend_limit_geo_override: JSON.stringify({ experiments: {}, area_code_overrides: {} }),
      friends_sheet_locket_count_config: JSON.stringify({
        items: [
          { threshold: 0, icon_name: "heart" },
          { threshold: 1, icon_name: "heart.fill" },
          { threshold: 10, emoji: "🤍" },
          { threshold: 100, emoji: "💛" },
          { threshold: 500, emoji: "❤️‍🔥" },
          { threshold: 1000, emoji: "🌟🫶🌟" },
          { threshold: 2000, emoji: "✨💟✨" },
          { threshold: 5000, emoji: "⚡️😵‍💫⚡" },
          { threshold: 10000, emoji: "✨⚡️😱⚡✨" }
        ]
      }),
      friend_locket_count_config: JSON.stringify({
        items: [
          { threshold: 0, icon_name: "heart" },
          { threshold: 1, icon_name: "heart.fill" },
          { threshold: 10, emoji: "🤍" },
          { threshold: 100, emoji: "💛" },
          { threshold: 500, emoji: "❤️‍🔥" },
          { threshold: 1000, emoji: "✨💗✨" },
          { threshold: 2000, emoji: "✨️⭐️✨" },
          { threshold: 5000, emoji: "✨💎✨" },
          { threshold: 10000, emoji: "✨🔐💛✨" }
        ]
      }),
      new_friends_monitoring_enabled: "true",
      improved_friend_suggestions: "true",
      show_friend_suggestions_by_default: "true",
      emoji_friend_suggestions: "true",
      prompt_contact_permissions_on_search: "true",
      populate_phone_numbers_from_suggest_friends: "true",
      hide_friends_enabled: "true",
      hide_invite_links: "false",
      hide_skip_contacts: "true",
      show_all_contacts: "true",
      show_invite_suggestions: "true",
      show_no_friends_bottom_sheet: "false",
      signup_allow_skip_add_friends: "true",
      allow_any_country_code: "true",
      enable_friend_suggestions: "true",
      enable_mutual_friends: "true",
      allow_friend_requests_from_explore: "true"
    });

    // 5. Moments, Streak, Chat & Tương tác
    Object.assign(obj.entries, {
      moment_views_enabled: "true",
      record_moment_views: "true",
      notify_moment_views: "true",
      chat_reactions_enabled: "true",
      conversation_reactions: "true",
      typing_indicators_enabled: "true",
      unsend_message_enabled: "true",
      messages_integration: "true",
      conversations_enabled: "true",
      hide_chat_button: "false",
      groups_enabled: "true",
      send_to_self_only_mode: "always_enabled",
      calendar_delete_moment_enabled: "true",
      calendar_rewind_enabled: "true",
      locket_yearbook_enabled: "true",
      yearbook_enabled: "true",
      year_in_review_enabled: "true",
      music_caption_full_song_preview: "true",
      music_caption_lyrics_enabled: "true",
      audio_messages_enabled: "true",
      voice_messages_enabled: "true",
      voice_caption_enabled: "true",
      longer_audio_captions: "true",
      burst_reactions_enabled: "true",
      reaction_sound_effects: "true",
      custom_reactions_enabled: "true",
      save_moment_without_watermark: "true",
      export_moment_raw_quality: "true",
      allow_screenshot_saving: "true",
      locket_yearbook_story_sharing_encouraged: "true",
      rollcall_enabled: "true",
      rollcall_comment_actions: "true",
      rollcall_profile_button: "true",
      rollcall_prompt_export_after_share: "true",
      rollcall_confirm_skip_tagging: "false",
      rollcall_tap_to_tag_enabled: "false"
    });

    // 6. Widget & Giao diện
    if (activeWidgetFrameUrl === "none") clearWidgetSelection(obj.entries);
    var widgetSelection = selectedWidgetConfig(obj.entries, activeWidgetFrameUrl);
    obj.entries.android_widget_frame_event_enabled = "true";
    if (widgetSelection) {
      Object.assign(obj.entries, {
        custom_widget_frames: "enabled",
        custom_widget_frames_enabled: "true",
        widget_frame_event: JSON.stringify(widgetSelection.event),
        widget_frames_config: JSON.stringify(widgetSelection.config),
        widget_frame_styles: JSON.stringify(widgetSelection.ids),
        seasonal_frames_config: JSON.stringify(widgetSelection.seasonal)
      });
    }
    Object.assign(obj.entries, {
      qr_code_config: JSON.stringify({ profile_enabled: true, scanning_enabled: true }),
      custom_profile_pics: "true"
    });

    // 7. Hệ thống & Hỗ trợ
    Object.assign(obj.entries, {
      safety_center: "true",
      help_center: "true",
      privacy_choices_setting: "true",
      request_att_permission: "true",
      invite_link_preview_variant: "4",
      share_history_config: JSON.stringify({ prompt_enabled: false, fetching_enabled: true }),
      persist_onboarding_step: "true",
      onboarding_contact_permission_step: "true",
      android_gold_subscription_override: "true"
    });

    // ============================================================
    // 8. OVERLAY & CAPTION TỰ CHỈNH (CHỮ + MÀU + ICON) + 2027
    // ============================================================
    function cap(id, text, colors, emoji, textColor) {
      return {
        overlay_id: "caption:" + id,
        source: "remote",
        caption: {
          background: { colors: colors },
          icon: { data: emoji || "", type: "emoji" },
          max_lines: 1,
          text: text,
          text_color: textColor || "#FFFFFFE6",
          type: "static_content"
        }
      };
    }

    function customCap(id, placeholder, colors, emoji) {
      return {
        overlay_id: "caption:" + id,
        source: "remote",
        caption: {
          background: { colors: colors },
          icon: { data: emoji || "✏️", type: "emoji" },
          max_lines: 2,
          placeholder: placeholder,
          text: "",
          text_color: "#FFFFFF",
          type: "custom_text",
          editable: true,
          allows_custom_color: true,
          allows_custom_emoji: true
        }
      };
    }

    var overlaySections = [
      {
        section: "✏️ Tự Chỉnh Chữ, Màu & Icon",
        items: [
          { overlay_id: "caption:standard", source: "local", caption: { type: "standard" } },
          { overlay_id: "caption:color_palette", source: "local", caption: { type: "color_palette" } },
          { overlay_id: "caption:music", source: "local", caption: { type: "music" } },
          { overlay_id: "caption:location", source: "local", caption: { type: "location" } },
          { overlay_id: "caption:weather", source: "local", caption: { type: "weather" } },
          { overlay_id: "caption:time", source: "local", caption: { type: "time" } },
          { overlay_id: "caption:streak", source: "local", caption: { type: "streak" } },
          { overlay_id: "caption:star_sign", source: "local", caption: { type: "star_sign" } },
          { overlay_id: "caption:poll", source: "local", caption: { type: "poll" } },
          { overlay_id: "caption:review", source: "local", caption: { type: "review" } },
          { overlay_id: "caption:locket_count", source: "local", caption: { type: "locket_count" } }
        ]
      },
      {
        section: "🦖 Design Thawngs",
        items: [
          cap("thawngs_2", "Locket Gold by Thawngs", ["#FFFF66", "#FFFF00"], "💛"),
          cap("thawngs_3", "I'm Lee Quang Thang", ["#99FFFF", "#66FFFF", "#66FF33"], "👑"),
          cap("thawngs_2027", "Thawngs 2027", ["#0F172A", "#F59E0B"], "🔥")
        ]
      },
      {
        section: "🎆 Chào 2027",
        items: [
          cap("hello_2027", "Hello 2027!", ["#DC2626", "#F59E0B"], "🎆"),
          cap("countdown_2027", "Countdown 2027", ["#1E1B4B", "#7C3AED"], "🥂"),
          cap("manifest_2027", "Manifest 2027 giàu to", ["#065F46", "#F59E0B"], "💰"),
          cap("tet_2027", "Tết 2027 tới rồi", ["#B91C1C", "#FBBF24"], "🧧"),
          cap("dinh_mui_2027", "Đinh Mùi bứt phá", ["#991B1B", "#F97316"], "🐐"),
          cap("new_me_2027", "2027 phiên bản mới", ["#312E81", "#38BDF8"], "✨"),
          cap("li_xi_2027", "Xin nhẹ phong bao lì xì", ["#DC2626", "#EF4444"], "🧧"),
          cap("van_su_2027", "2027 vạn sự như ý", ["#BE185D", "#F472B6"], "🌸"),
          cap("thoat_e_2027", "2027 thoát ế thành công", ["#E11D48", "#FB7185"], "💘"),
          cap("khong_deadline_2027", "2027 né hết deadline", ["#0F766E", "#2DD4BF"], "🕊️"),
          cap("christmas_day_2026", "Giáng sinh an lành", ["#E53935", "#A81818"], "🎄")
        ]
      },
      {
        section: "🔥 Gen Z & Trend TikTok",
        items: [
          cap("dinh_noc", "Đỉnh nóc kịch trần", ["#EA580C", "#FACC15"], "🔥"),
          cap("vo_tri", "Khoảnh khắc vô tri", ["#475569", "#94A3B8"], "🫠"),
          cap("kiep_nan_82", "Kiếp nạn thứ 82", ["#7F1D1D", "#EF4444"], "🌪️"),
          cap("chua_lanh", "Đi chữa lành", ["#047857", "#34D399"], "🌿"),
          cap("mai_keo", "Mãi keo mãi mận", ["#9D174D", "#F472B6"], "💅"),
          cap("flex_nhe", "Flex nhẹ thôi nha", ["#1D4ED8", "#38BDF8"], "💎"),
          cap("toi_cong_chuyen", "Tới công chuyện luôn", ["#B91C1C", "#F97316"], "🚨"),
          cap("het_nuoc_cham", "Ngon hết nước chấm", ["#0F766E", "#2DD4BF"], "👌"),
          cap("chay_pho", "Lên đồ cháy phố", ["#18181B", "#F59E0B"], "⚡"),
          cap("over_hop", "Over hợp luôn á", ["#6D28D9", "#EC4899"], "✨"),
          cap("toang_that_roi", "Toang thật rồi", ["#F44336", "#B71C1C"], "🐉"),
          cap("hong_drama", "Hóng drama", ["#8A2387", "#F27121"], "🍿"),
          cap("cuoi_vcl", "Cười vcl m oi", ["#F7971E", "#FFEE58"], "😂", "#000000E6"),
          cap("vl_m_oi", "vl m ơi?", ["#1F1C2C", "#C9D6FF"], "😳"),
          cap("check_var", "Check VAR liền", ["#11998E", "#38EF7D"], "📺"),
          cap("oach_xa_lach", "oách xà lách", ["#11998E", "#38EF7D"], "🥬"),
          cap("het_cuu", "Này là hết cứu", ["#607D8B", "#455A64"], "❌"),
          cap("dien_anh", "Quá là điện ảnh", ["#26A69A", "#00897B"], "🎬"),
          cap("deadline", "Deadline dí tụt quần", ["#ED213A", "#93291E"], "🔥"),
          cap("tien_dau_ma_tieu", "Tiền đâu mà tiêu", ["#11998E", "#38EF7D"], "💸"),
          cap("ua_alo", "Ủa alo", ["#8E2DE2", "#4A00E0"], "📞"),
          cap("ua_alo_2", "Ủa alo?", ["#9C27B0", "#7B1FA2"], "❓"),
          cap("tinh_hoa_hoi_tu", "Tinh hoa hội tụ", ["#FFD700", "#FF8C00"], "✨", "#000000E6"),
          cap("ngoan_xinh_yeu", "Ngoan xinh yêu của ai?", ["#FFAFBD", "#FFC3A0"], "🌸", "#000000E6")
        ]
      },
      {
        section: "💕 Tình Yêu & Tâm Trạng",
        items: [
          cap("com_tro", "Phát cơm tró nhẹ", ["#E11D48", "#FDA4AF"], "🍚"),
          cap("me_chu_e", "Mê chữ ê kéo dài", ["#DB2777", "#F9A8D4"], "😍"),
          cap("em_nho_anhh", "em nhớ anhh", ["#FF6B81", "#FFB3C6"], "🥺"),
          cap("i_love_you", "i love you", ["#FF8FAB", "#FFE5EC"], "💗"),
          cap("cho_hun_mieng", "cho hun miếng coi", ["#F3AFC7", "#F4C9BB"], "😘"),
          cap("muon_duoc_om", "Muốn được ôm", ["#FF9A9E", "#FECFEF"], "🫂"),
          cap("iu_thi_noi", "iu thì nói, đừng có ngại", ["#FFD166", "#FFF3D0"], "🤭", "#000000E6"),
          cap("dating_time", "Dating Time!", ["#E91E63", "#F44336"], "💕"),
          cap("het_pin", "Hết pin cần sạc gấp", ["#334155", "#64748B"], "🪫"),
          cap("an_cu", "Tạm ẩn cư vài hôm", ["#1E293B", "#475569"], "😶‍🌫️"),
          cap("on_that", "Bất ổn thật sự", ["#636363", "#A2AB58"], "🫠"),
          cap("khong_cam_xuc", "Không cảm xúc", ["#434343", "#000000"], "🗿"),
          cap("overthinking", "Overthinking vai chưởng", ["#2C3E50", "#4CA1AF"], "🤯")
        ]
      },
      {
        section: "🎨 Decorative & Check-in",
        items: [
          cap("good_morning", "Good morning", ["#EF7402", "#EABF0F"], "☀️"),
          cap("goodnight", "Goodnight", ["#370C6F", "#575CD4"], "🌙"),
          cap("ootd", "OOTD", ["#FFFFFF", "#DBDBDB"], "🕶", "#101010E6"),
          cap("miss_you", "Miss you", ["#EC0C00", "#FF493F"], "🥰"),
          cap("party_time", "Party Time!", ["#5EFFF5", "#FCFF57"], "🪩", "#000000E6"),
          cap("coffee_time", "Coffee Time!", ["#4E342E", "#8D6E63"], "☕"),
          cap("mixue_time", "Mixue Time!", ["#FFF9C4", "#F8BBD0"], "🍦", "#000000E6"),
          cap("locket_time", "Locket Time!", ["#ECEFF1", "#B3E5FC"], "📷", "#000000E6"),
          cap("checkin_haiphong", "Hải Phòng City 🌊", ["#0F2027", "#2C5364"], "⚓"),
          cap("checkin_dalat", "Đà Lạt Sương Mù ☕", ["#134E5E", "#71B280"], "🌲"),
          cap("checkin_hanoi", "Hà Nội 36 Phố Phường 🏮", ["#C33764", "#1D2671"], "🏮"),
          cap("checkin_saigon", "Sài Gòn Hoa Lệ 🏙️", ["#FF416C", "#FF4B2B"], "🏙️"),
          cap("location_tokyo", "Shinjuku, Tokyo 🇯🇵", ["#ED213A", "#93291E"], "⛩️"),
          cap("location_paris", "Tháp Eiffel, Paris 🇫🇷", ["#141E30", "#243B55"], "🗼")
        ]
      }
    ];

    if (activeCustomCaptions.length > 0) {
      var customItems = [];
      for (var ci = 0; ci < activeCustomCaptions.length && ci < 10; ci++) {
        var cc = activeCustomCaptions[ci];
        if (!cc || typeof cc.text !== "string" || !cc.text.trim()) continue;
        var colors = Array.isArray(cc.colors) && cc.colors.length ? cc.colors.slice(0, 2) : ["#0D9488", "#0F766E"];
        var capObj = {
          background: { colors: colors },
          max_lines: 1,
          text: cc.text.trim().slice(0, 60),
          text_color: cc.textColor === "#111827" ? "#111827" : "#FFFFFF",
          type: "static_content"
        };
        if (typeof cc.icon === "string" && cc.icon.trim()) {
          capObj.icon = { data: cc.icon.trim().slice(0, 8), type: "emoji" };
        }
        customItems.push({ overlay_id: "caption:lqt_user_" + ci, source: "remote", caption: capObj });
      }
      if (customItems.length > 0) {
        overlaySections.splice(1, 0, { section: "✨ Caption của tôi", items: customItems });
      }
    }
    if (extraOverlaySections.length > 0) {
      var insertPos = activeCustomCaptions.length > 0 ? 2 : 1;
      overlaySections = overlaySections.slice(0, insertPos).concat(extraOverlaySections).concat(overlaySections.slice(insertPos));
    }

    Object.assign(obj.entries, {
      overlay_navigator_enabled: "true",
      captions_enabled: "true",
      custom_caption_enabled: "true",
      custom_captions_enabled: "true",
      caption_color_picker_enabled: "true",
      caption_custom_color_enabled: "true",
      caption_emoji_picker_enabled: "true",
      caption_icon_picker_enabled: "true",
      free_text_caption_enabled: "true",
      editable_captions_enabled: "true",
      music_caption_enabled: "true",
      music_caption_song_preview_enabled: "true",
      link_caption_link_enabled: "true",

      overlays_v2_config: JSON.stringify({
        suggestions_enabled: true,
        custom_text_enabled: true,
        custom_color_enabled: true,
        custom_emoji_enabled: true
      }),

      // Đưa standard, color_palette, custom lên đầu để luôn hiện nút gõ chữ + chọn màu + icon
      overlay_dynamic_captions: JSON.stringify([
        "standard", "color_palette", "custom", "music", "location", "weather",
        "time", "streak", "star_sign", "poll", "review", "locket_count",
        "party_time", "good_morning", "goodnight", "ootd", "miss_you",
        "thawngs_1", "thawngs_2027", "hello_2027", "tet_2027"
      ]),

      overlay_items: JSON.stringify(overlaySections)
    });

    // Áp dụng ghi đè nhanh từ USER_CONFIG.extraEntries (ưu tiên cao nhất)
    if (Object.keys(extraEntries).length > 0) {
      Object.assign(obj.entries, extraEntries);
    }

    var outBody = JSON.stringify(obj);
    var resHeaders = ($response && $response.headers) ? Object.assign({}, $response.headers) : {};
    resHeaders["Cache-Control"] = "no-store, no-cache, must-revalidate";
    resHeaders["Pragma"] = "no-cache";
    delete resHeaders["ETag"];
    delete resHeaders["etag"];
    delete resHeaders["If-None-Match"];
    delete resHeaders["if-none-match"];
    delete resHeaders["Last-Modified"];
    delete resHeaders["last-modified"];
    // ETag duy nhất theo cfgHash + templateVersion gốc + độ dài body
    resHeaders["etag"] = '"lqt-locket-' + cfgHash.toString(16) + "-" + origTplVer.toString(16) + "-" + outBody.length.toString(16) + '"';

    $done({ body: outBody, status: 200, headers: resHeaders });
  } catch (err) {
    console.log("[Locket Gold • Lee Quang Thắng] Lỗi runtime, giữ nguyên phản hồi gốc:", err && err.message ? err.message : err);
    $done({});
  }
})();
