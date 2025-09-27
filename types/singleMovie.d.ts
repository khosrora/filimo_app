export interface MovieResponse {
  data: {
    type: "Movie";
    id: number;
    attributes: MovieAttributes;
  };
  meta: {
    promote_televika_in_filimo: boolean;
  };
}

export interface MovieAttributes {
  General: {
    id: number;
    uid: string;
    title: string;
    title_en: string;
    title_fa: string;
    movie_title_seo: string;
    movie_name: string;
    pre_title: string;
    descr_seo: string;
    wikipedia_fa: string | null;
    wikipedia_en: string | null;
    descr: string;
    descr_en: string;
    descr_title: string;
    is_watch_deny: {
      enable: boolean;
      country: string | null;
    };
    message: {
      link: {
        link_type: string | null;
        link_text: string | null;
        link_key: string | null;
      };
      text: string;
      icon: string | null;
    };
    operator_btn: any[];
    active_features: any[];
    show_discount_banner: boolean;
    review: string;
    is_school: boolean;
    online_release: {
      text: string | null;
      icon: string | null;
    };
    alert_point: string | null;
    is_free_movie: boolean;
    country: string;
    publish_date: string; // ISO string
    seo_publish_date: string; // ISO string
    pro_year: number;
    sdate: string;
    cost_type: string;
    about_movie: string;
    about_movie_en: string;
    about_movie_ar: string;
    about_movie_tr: string | null;
    meta_descr: string | null;
    imdb_rate: string;
    age_range: string;
    movie_detail: string;
    movie_detail_arr: any;
    freemium_text: string;
    rel_data: {
      rel_type: string;
      rel_id: string;
      rel_uid: string | null;
      rel_title: string | null;
      rel_type_txt: string;
    };
    cover: string;
    cover_data: {
      vertical: string;
      horizontal: string;
    };
    cover_video_data: {
      vertical: string | null;
      horizontal: string | null;
      ver_type: string | null;
      hor_type: string | null;
    };
    movie_logo: string;
    episode_season_count: string;
    season_count: string;
    director: {
      name: string;
      link_key: string;
      link_type: string;
    }[];
    categories: {
      title_en: string;
      title: string;
      link_type: string;
      link_key: string;
    }[];
    meta_data: any;
    faq_data: any;
    cast: {
      Samsung: boolean;
      Lg: boolean;
      Chrome: boolean;
    };
    thumbnails: {
      movie_img_s: string;
      movie_img_m: string;
      movie_img_b: string;
    };
    thumbplay: {
      thumbplay_img_s: string;
      thumbplay_img_m: string;
      thumbplay_img_b: string;
    };
    duration: {
      value: number;
      text: string;
    };
    tags: {
      id: number;
      title: string;
      link_key: string;
      domain_special: string | null;
      link_type: string;
    }[];
    serial: {
      enable: boolean;
      season_id: string;
      serial_part: string;
      title: string;
      episode_season_text: string;
      title_seo: string;
      parent_id: string;
      season_text: string;
      episode_text: string;
      last_part: boolean;
      next_serial_part: string | null;
      schedule: {
        week: Record<string, string>;
        text: string;
        time: {
          plain: string;
          hour_24: number;
          hour_12: number;
          minute: number;
          part_of_day: string;
        };
      };
      episode_section_title: string;
    };
    countries: {
      title: string;
      title_en: string;
    }[];
    HD: {
      enable: boolean;
      text: string;
    };
    dubbed: {
      enable: boolean;
      text: string | null;
    };
    subtitle: {
      enable: boolean;
      text: string | null;
      data: any;
    };
    badge_movies: {
      deaf: boolean | null;
      backstage: boolean | null;
      blind: boolean | null;
      commingsoon: boolean;
      online_release: boolean;
    };
    has_glance: boolean;
    exclusive: {
      is_active: boolean;
      icon: string | null;
    };
    audio: string;
    multiAudio: boolean;
    is_filimo: boolean;
    is_televika: boolean;
    cast_skip_arr: {
      intro_s: number;
      intro_e: number;
      cast_s: number;
    };
    seo_title: string;
    summary_movie_details: SummaryMovieDetail[];
    sublabels_movie_details: {
      text: string;
      icon: {
        url: string | null;
        ratio: string | null;
      };
    }[];
  };
  action_data: {
    rate: {
      movie: {
        enable: boolean;
        enable_by_cnt: boolean;
        average: number;
        count: number;
        percent: number;
        details: {
          rate1: number;
          rate2: number;
          rate3: number;
          rate4: number;
          rate5: number;
        };
      };
      user: {
        rate: number | null;
        rate_status: string | null;
        like_url: string;
        dislike_url: string;
      };
    };
    wish: {
      enable: boolean | null;
      link: string;
      link_text: string;
      icon: string;
    };
  };
  watch_action: {
    type: string;
    link_type: string;
    link_key: string;
    link_text: string;
    badge: string | null;
    badges: any;
    active_season: string;
    btn: {
      bg_color: string;
      text_color: string;
      icon: string;
      text: string;
      style: string;
      promote_televika_banner: boolean;
    };
    can_download: {
      enable: boolean;
      title: string;
      text: string;
      link: string;
      showDownloadButton: boolean;
    };
    party: {
      enable: boolean;
      link_key: string;
      link_type: string;
      link_text: string;
    };
  };
}

export interface SummaryMovieDetail {
  label: string;
  items: {
    text: string;
    icon: {
      url: string | null;
      ratio: string | null;
    };
    bgcolor: string | null;
    border: {
      color: string | null;
      width: number | null;
      radius: number | null;
    };
  }[];
}
