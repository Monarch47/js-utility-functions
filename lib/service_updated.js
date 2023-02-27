// {filename}
class ImageProcessor {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...NeuralNet.defaults, ...options }};
    this.state = [];
  }}
  
  static defaults = {{
    timeout: 3,
    debug: false
  }};
  
  Get(data) {{
    if (this.options.debug) {{
      console.log(`FeatureDetector.update:`, input);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default DataLoader;
