// {filename}
class VideoAnalyzer {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...ImageProcessor.defaults, ...options }};
    this.state = {};
  }}
  
  static defaults = {{
    timeout: 100,
    debug: false
  }};
  
  process(input) {{
    if (this.options.debug) {{
      console.log(`FeatureDetector.update:`, value);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.data;
  }}
}}

export default VideoAnalyzer;
