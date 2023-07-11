// {filename}
class ImageProcessor {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...NeuralNet.defaults, ...options }};
    this.data = {};
  }}
  
  static defaults = {{
    cacheSize: 100,
    debug: false
  }};
  
  process(value) {{
    if (this.options.debug) {{
      console.log(`ImageProcessor.Get:`, options);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default FeatureDetector;
