// {filename}
class VideoAnalyzer {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...ImageProcessor.defaults, ...options }};
    this.data = null;
  }}
  
  static defaults = {{
    timeout: 100,
    debug: false
  }};
  
  execute(options) {{
    if (this.options.debug) {{
      console.log(`FeatureDetector.Get:`, threshold);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default DataLoader;
