// Pure derivations from raw DOM statistics.
import { boxUnionShare } from './ids.mjs';

const entries = (hist) => Object.entries(hist).map(([k, v]) => [Number(k), v]);

// Body size = font size carrying the most visible characters (character-weighted mode).
export const bodyFontSize = (sizeHist) => {
  const e = entries(sizeHist);
  return e.length === 0 ? null : e.reduce((a, b) => (b[1] > a[1] || (b[1] === a[1] && b[0] < a[0]) ? b : a))[0];
};

export const largestFontSize = (sizeHist) => {
  const e = entries(sizeHist);
  return e.length === 0 ? null : Math.max(...e.map(([s]) => s));
};

export const typeSizeRatio = (sizeHist) => {
  const body = bodyFontSize(sizeHist);
  const largest = largestFontSize(sizeHist);
  return body && largest ? largest / body : null;
};

// Families carrying at least `minShare` of visible characters.
export const distinctFamilies = (familyChars, minShare = 0.01) => {
  const total = Object.values(familyChars).reduce((s, v) => s + v, 0);
  return total === 0 ? 0 : Object.values(familyChars).filter((v) => v / total >= minShare).length;
};

export const distinctFontSizes = (sizeHist, minShare = 0.01) => distinctFamilies(sizeHist, minShare);

const inRegion = (boxes, height) =>
  boxes.filter((b) => b.y < height).map((b) => ({ ...b, h: Math.min(b.h, height - b.y) }));

export const deriveDomFeatures = (raw, cappedHeight) => {
  const { width, height } = raw.viewport;
  const fold = { width, height };
  const full = { width, height: cappedHeight };
  const headings = Object.values(raw.heading_counts).reduce((s, v) => s + v, 0);
  return {
    dom_node_count: raw.node_count,
    dom_img_count: raw.img_count,
    dom_heading_count: headings,
    dom_h1_count: raw.heading_counts.h1,
    dom_link_count: raw.link_count,
    dom_button_count: raw.button_count,
    dom_canvas_count: raw.canvas_count,
    dom_video_count: raw.video_count,
    dom_webgl_present: raw.webgl_contexts_requested > 0 ? 1 : 0,
    dom_animations_running: raw.animations_running,
    dom_elements_with_transition: raw.elements_with_transition,
    dom_text_chars_visible: raw.text_chars_visible,
    type_distinct_families: distinctFamilies(raw.font_family_chars),
    type_distinct_sizes: distinctFontSizes(raw.font_size_hist_chars),
    type_body_size_px: bodyFontSize(raw.font_size_hist_chars),
    type_largest_size_px: largestFontSize(raw.font_size_hist_chars),
    type_size_ratio: typeSizeRatio(raw.font_size_hist_chars),
    text_area_share_fold: boxUnionShare(inRegion(raw.text_boxes, height), fold),
    image_area_share_fold: boxUnionShare(inRegion(raw.image_boxes, height), fold),
    text_area_share_full: boxUnionShare(inRegion(raw.text_boxes, cappedHeight), full),
    image_area_share_full: boxUnionShare(inRegion(raw.image_boxes, cappedHeight), full),
    page_height_viewports: raw.page_height / height,
    transfer_bytes_resource_timing: raw.transfer_bytes_resource_timing,
    resource_count: raw.resource_count,
    load_event_end_ms: raw.nav_timing ? raw.nav_timing.load_event_end_ms : null,
    dom_content_loaded_ms: raw.nav_timing ? raw.nav_timing.dom_content_loaded_ms : null,
    response_start_ms: raw.nav_timing ? raw.nav_timing.response_start_ms : null,
  };
};
