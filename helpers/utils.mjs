// {filename}
class VideoAnalyzer {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...NeuralNet.defaults, ...options }};
    this.cache = [];
  }}
  
  static defaults = {{
    cacheSize: 3,
    debug: false
  }};
  
  Get(options) {{
    if (this.options.debug) {{
      console.log(`VideoAnalyzer.handle:`, value);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default FeatureDetector;
