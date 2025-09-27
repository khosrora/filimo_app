export interface MovieItem {
  type: "movies";
  id: number;
  attributes: MovieAttributes;
}

export interface MovieAttributes {
  id: string;
  link_type: string;
  link_key: string;
  theme: string;
  output_type: string;
  movie_id: string;
  uid: string;
  movie_title: string;
  movie_title_en: string;
  tag_id: string;

  serial: {
    enable: boolean;
    parent_title: string;
    season_id: string;
    serial_part: string;
    parent_id: string;
    part_text: string;
    season_text: string;
    last_part: boolean;
  };

  watermark: boolean;
  HD: boolean;
  watch_list_action: string;
  commingsoon_txt: string;

  rel_data: {
    rel_type: string;
    rel_id: string | null;
    rel_uid: string | null;
    rel_title: string | null;
    rel_type_txt: string;
  };

  badge: {
    free: boolean;
    backstage: boolean;
    vision: boolean;
    hear: boolean;
    online_release: boolean;
    exclusive: boolean;
    commingsoon: boolean;
    info: any[]; // refine if needed
  };

  rate_enable: boolean;
  rate_enable_by_cnt: boolean;
  rate_info: any | null; // refine if you know schema
  subtitle_list: any | null;

  descr: string;
  cover: string;
  publish_date: string;
  age_range: string;

  pic: {
    movie_img_s: string;
    movie_img_m: string;
    movie_img_b: string;
  };

  rate_avrage: string;
  avg_rate_label: string;
  pro_year: string;
  imdb_rate: string;

  categories: {
    title_en: string;
    title: string;
    link_type: string;
    link_key: string;
  }[];

  duration: string | null;

  countries: {
    country: string;
    country_en: string;
  }[];

  dubbed: {
    enable: boolean;
    text: string;
  };

  subtitle: {
    enable: boolean;
    text: string;
  };

  audio: {
    languages: string[];
    isMultiLanguage: boolean;
  };

  language_info: {
    flag: string;
    text: string;
  };

  director: string;
  last_watch: string | null;
  freemium: boolean;
  position: string | null;
  sid: string | null;
  uuid: string | null;
}
