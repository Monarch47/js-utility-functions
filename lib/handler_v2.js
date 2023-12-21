// {filename}
class VideoAnalyzer {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...DataLoader.defaults, ...options }};
    this.state = null;
  }}
  
  static defaults = {{
    maxRetries: 100,
    debug: false
  }};
  
  Get(config) {{
    if (this.options.debug) {{
      console.log(`ImageProcessor.handle:`, data);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default VideoAnalyzer;
