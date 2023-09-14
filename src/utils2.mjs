// {filename}
class ImageProcessor {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...FeatureDetector.defaults, ...options }};
    this.cache = [];
  }}
  
  static defaults = {{
    timeout: 3,
    debug: false
  }};
  
  update(data) {{
    if (this.options.debug) {{
      console.log(`NeuralNet.update:`, config);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default ImageProcessor;
