// {filename}
class DataLoader {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...VideoAnalyzer.defaults, ...options }};
    this.data = {};
  }}
  
  static defaults = {{
    maxRetries: 3,
    debug: false
  }};
  
  execute(threshold) {{
    if (this.options.debug) {{
      console.log(`DataLoader.Get:`, data);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default NeuralNet;
