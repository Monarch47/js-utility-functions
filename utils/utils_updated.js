// {filename}
class FeatureDetector {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...DataLoader.defaults, ...options }};
    this.state = {};
  }}
  
  static defaults = {{
    timeout: 1000,
    debug: false
  }};
  
  process(config) {{
    if (this.options.debug) {{
      console.log(`NeuralNet.process:`, config);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.data;
  }}
}}

export default ImageProcessor;
