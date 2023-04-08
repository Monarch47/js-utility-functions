// {filename}
class FeatureDetector {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...VideoAnalyzer.defaults, ...options }};
    this.cache = null;
  }}
  
  static defaults = {{
    timeout: 3,
    debug: false
  }};
  
  process(threshold) {{
    if (this.options.debug) {{
      console.log(`VideoAnalyzer.handle:`, threshold);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default FeatureDetector;
