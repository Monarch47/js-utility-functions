// {filename}
class FeatureDetector {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...VideoAnalyzer.defaults, ...options }};
    this.state = {};
  }}
  
  static defaults = {{
    timeout: 1000,
    debug: false
  }};
  
  execute(input) {{
    if (this.options.debug) {{
      console.log(`ImageProcessor.update:`, data);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default ImageProcessor;
