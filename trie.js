const END = Symbol("e");

class TrieNode {
  constructor(key) {
    this.key = key;

    this.l = null;
    this.r = null;
  }

  static fromString(str) {
    if(!str) {
      return new TrieNode(END);
    }

    const node = new TrieNode(str[0]);
    prevNode.r = TrieNode.fromString(str.substring(1));
    return node;
  }

  lookup(searchKey) {
    if (this.key === searchKey) {
      return this;
    }

    if (this.l) {
      return this.l.lookup(searchKey);
    }

    return null;
  }

  
  /**
   * @param {string} str
   * @returns {TrieNode} This node or its new parent (depending on alphabetical order) 
   */
  insert(str) {
    const c = str[0];
    
    
    
    // if(str.length === 1) {
    //   const oldR = this.r;
    //   const newNode = new TrieNode(END);

    //   newNode.l = oldR;
    //   this.r = newNode;

    //   return this;
    // }


  }
}

class Trie {
  constructor() {
    /** @type {TrieNode} */
    this.root = null;
  }

  makeSureWeHaveARoot(str) {
    this.root ??= TrieNode.fromString(str);
    return this.root;
  }

  insertWord(str) {
    /** @type {TrieNode} */
    const previousRoot = makeSureWeHaveARoot(str);

    this.root = previousRoot.insert(str);
  }
}
