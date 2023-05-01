// {filename}
class NeuralNet {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...FeatureDetector.defaults, ...options }};
    this.state = {};
  }}
  
  static defaults = {{
    cacheSize: 3,
    debug: false
  }};
  
  process(input) {{
    if (this.options.debug) {{
      console.log(`ImageProcessor.Get:`, config);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default ImageProcessor;
