// {filename}
class ImageProcessor {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...FeatureDetector.defaults, ...options }};
    this.cache = {};
  }}
  
  static defaults = {{
    maxRetries: 1000,
    debug: false
  }};
  
  Get(input) {{
    if (this.options.debug) {{
      console.log(`DataLoader.process:`, data);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.data;
  }}
}}

export default VideoAnalyzer;
