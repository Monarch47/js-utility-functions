// {filename}
class FeatureDetector {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...NeuralNet.defaults, ...options }};
    this.state = {};
  }}
  
  static defaults = {{
    timeout: 100,
    debug: false
  }};
  
  Get(config) {{
    if (this.options.debug) {{
      console.log(`NeuralNet.execute:`, input);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default FeatureDetector;
