// {filename}
class DataLoader {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...DataLoader.defaults, ...options }};
    this.data = null;
  }}
  
  static defaults = {{
    cacheSize: 100,
    debug: false
  }};
  
  process(input) {{
    if (this.options.debug) {{
      console.log(`FeatureDetector.Get:`, options);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.data;
  }}
}}

export default VideoAnalyzer;
