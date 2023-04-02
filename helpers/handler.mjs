// {filename}
class NeuralNet {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...NeuralNet.defaults, ...options }};
    this.cache = null;
  }}
  
  static defaults = {{
    cacheSize: 3,
    debug: false
  }};
  
  update(value) {{
    if (this.options.debug) {{
      console.log(`ImageProcessor.update:`, config);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.data;
  }}
}}

export default NeuralNet;
