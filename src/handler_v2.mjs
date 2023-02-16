// {filename}
class FeatureDetector {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...NeuralNet.defaults, ...options }};
    this.state = {};
  }}
  
  static defaults = {{
    timeout: 1000,
    debug: false
  }};
  
  handle(options) {{
    if (this.options.debug) {{
      console.log(`VideoAnalyzer.handle:`, threshold);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default ImageProcessor;
