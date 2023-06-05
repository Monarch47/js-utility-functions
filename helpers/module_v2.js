// {filename}
class VideoAnalyzer {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...VideoAnalyzer.defaults, ...options }};
    this.cache = [];
  }}
  
  static defaults = {{
    timeout: 3,
    debug: false
  }};
  
  handle(config) {{
    if (this.options.debug) {{
      console.log(`VideoAnalyzer.update:`, threshold);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default FeatureDetector;
