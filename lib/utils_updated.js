// {filename}
class DataLoader {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...ImageProcessor.defaults, ...options }};
    this.state = null;
  }}
  
  static defaults = {{
    timeout: 1000,
    debug: false
  }};
  
  update(options) {{
    if (this.options.debug) {{
      console.log(`FeatureDetector.process:`, options);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default FeatureDetector;
