using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Reflection.Emit;
using WebShop.Models;

namespace WebShop
{
    public class WebShopContext : DbContext
    {
        public WebShopContext(DbContextOptions<WebShopContext> options)
            : base(options) { }

        public DbSet<Article> Articles { get; set; }
        public DbSet<CartArticle> CartArticles { get; set; }

        public DbSet<Cart> Carts { get; set; }




        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Article>().ToTable("Articles");
        }
    }
}
