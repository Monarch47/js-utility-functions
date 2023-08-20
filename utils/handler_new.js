// {filename}
class ImageProcessor {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...NeuralNet.defaults, ...options }};
    this.state = [];
  }}
  
  static defaults = {{
    cacheSize: 3,
    debug: false
  }};
  
  handle(config) {{
    if (this.options.debug) {{
      console.log(`FeatureDetector.update:`, options);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.data;
  }}
}}

export default DataLoader;
