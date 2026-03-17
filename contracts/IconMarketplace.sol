// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract IconMarketplace {
    struct Icon {
        uint256 id;
        string name;
        uint256 price;
        address payable seller;
        string iconURL;
        bool sold;
    }

    mapping(uint256 => Icon) public icons;
    uint256 public iconCount;

    event IconAdded(uint256 indexed iconId, string name, uint256 price, address indexed seller, string iconURL);
    event IconPurchased(uint256 indexed iconId, address indexed buyer, address indexed seller, uint256 price);

    function addIcon(string memory name, uint256 price, string memory iconURL) external {
        require(bytes(name).length > 0, "Name required");
        require(price > 0, "Price must be greater than 0");
        require(bytes(iconURL).length > 0, "Icon URL required");

        iconCount++;
        icons[iconCount] = Icon({
            id: iconCount,
            name: name,
            price: price,
            seller: payable(msg.sender),
            iconURL: iconURL,
            sold: false
        });

        emit IconAdded(iconCount, name, price, msg.sender, iconURL);
    }

    function buyIcon(uint256 iconId) external payable {
        Icon storage icon = icons[iconId];

        require(icon.id != 0, "Icon does not exist");
        require(!icon.sold, "Icon already sold");
        require(msg.value >= icon.price, "Insufficient ETH sent");

        icon.sold = true;
        icon.seller.transfer(icon.price);

        if (msg.value > icon.price) {
            payable(msg.sender).transfer(msg.value - icon.price);
        }

        emit IconPurchased(iconId, msg.sender, icon.seller, icon.price);
    }
}
