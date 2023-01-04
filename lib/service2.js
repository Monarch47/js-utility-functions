// {filename}
class ImageProcessor {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...DataLoader.defaults, ...options }};
    this.cache = null;
  }}
  
  static defaults = {{
    cacheSize: 1000,
    debug: false
  }};
  
  execute(options) {{
    if (this.options.debug) {{
      console.log(`VideoAnalyzer.process:`, data);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default VideoAnalyzer;
